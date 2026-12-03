import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'List maintenance runs',
      description: 'List scheduled and/or recent maintenance runs for specified resources.\n',
      operationId: 'list-maintenance',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema,
                  ),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          resourceId: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
              }),
            ),
          ),
          ownerId: Type.Optional(Type.Array(Type.String())),
          state: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('scheduled'),
                Type.Literal('in_progress'),
                Type.Literal('user_fix_required'),
                Type.Literal('cancelled'),
                Type.Literal('succeeded'),
                Type.Literal('failed'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance/:maintenanceRunID',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Retrieve maintenance run',
      description: 'Retrieve the maintenance run with the provided ID.',
      operationId: 'retrieve-maintenance',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
                    type: Type.String(),
                    scheduledAt: Type.String({ format: 'date-time' }),
                    pendingMaintenanceBy: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'If present, the maintenance run cannot be scheduled for later than this date-time.',
                      }),
                    ),
                    state: Paths1maintenanceGetParameters2SchemaItems,
                    resourceId: Paths1maintenanceGetParameters0SchemaItems,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          maintenanceRunID: Type.String({
            pattern: '^mrn-[0-9a-z]{20}$',
            examples: ['mrn-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Update maintenance run',
      description:
        "Update the maintenance run with the provided ID.\n\nUpdates from this endpoint are asynchronous. To check your update's status, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n",
      operationId: 'update-maintenance',
      responses: {
        '202': { description: 'Maintenance run updated' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          scheduledAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maintenance/:maintenanceRunID/trigger',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Trigger maintenance run',
      description:
        "Trigger the scheduled maintenance run with the provided ID.\n\nTriggering maintenance is asynchronous. To check whether maintenance has started, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n\nAs maintenance progresses, the run's `state` will change from `scheduled` to other values, such as `in_progress` and `succeeded`.\n",
      operationId: 'trigger-maintenance',
      responses: {
        '202': { description: 'Maintenance run triggered' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
