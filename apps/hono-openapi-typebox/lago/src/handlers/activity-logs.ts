import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActivityLogsPaginatedSchema,
  ActivityLogSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const activityLogsHandler = new Hono()
  .get(
    '/activity_logs',
    describeRoute({
      tags: ['activity_logs'],
      summary: 'List all activity logs',
      description:
        'This endpoint retrieves all existing activity logs that represent actions performed on application resources. Logs are returned from the most recent to the oldest.',
      operationId: 'findAllActivityLogs',
      responses: {
        '200': {
          description: 'List of activity logs',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActivityLogsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          to_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          'activity_types[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['billable_metric.created', 'billable_metric.updated']],
            }),
          ),
          'activity_sources[]': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('api'), Type.Literal('front'), Type.Literal('system')]),
              { examples: [['api', 'front']] },
            ),
          ),
          'user_emails[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['dinesh@piedpiper.example']] }),
          ),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          external_subscription_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          'resource_ids[]': Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              examples: [
                ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
              ],
            }),
          ),
          'resource_types[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['BillableMetric', 'Invoice']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activity_logs/:activity_id',
    describeRoute({
      tags: ['activity_logs'],
      summary: 'Retrieve an activity log',
      description:
        'This endpoint retrieves an existing activity log that represents an action performed on some resource. The activity log is identified by its unique activity_id.',
      operationId: 'findActivityLog',
      responses: {
        '200': {
          description: 'Activity log',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ActivityLogSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          activity_id: Type.String({
            format: 'uuid',
            examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
