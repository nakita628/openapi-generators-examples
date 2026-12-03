import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationResponseSchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  ConsumptionHistoryGranularitySchema,
  GeneralErrorSchema,
  GeneralErrorResponse,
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

export const consumptionHistoryHandler = new Hono()
  .get(
    '/consumption_history/account',
    describeRoute({
      summary: 'Get account consumption metrics',
      description:
        'Retrieves consumption metrics for Scale and Business plan accounts. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\n',
      tags: ['Consumption'],
      operationId: 'getConsumptionHistoryPerAccount',
      responses: {
        '200': {
          description: 'Returned consumption metrics for the Neon account',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsumptionHistoryPerAccountResponseSchema)),
            },
          },
        },
        '403': {
          description:
            'This endpoint is not available. It is only supported for Scale and Business plan accounts.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '404': {
          description: 'Account is not a member of the organization specified by `org_id`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '406': {
          description:
            'The specified `date-time` range is outside the boundaries of the specified `granularity`.\nAdjust your `from` and `to` values or select a different `granularity`.\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String({ format: 'date-time' }),
          to: Type.String({ format: 'date-time' }),
          granularity: ConsumptionHistoryGranularitySchema,
          org_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
          include_v1_metrics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumption_history/projects',
    describeRoute({
      summary: 'Get consumption metrics for each project',
      description:
        "Retrieves consumption metrics for Scale and Business plan projects. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\nIssuing a call to this API does not wake a project's compute endpoint.\n",
      tags: ['Consumption'],
      operationId: 'getConsumptionHistoryPerProject',
      responses: {
        '200': {
          description: 'Returned project consumption metrics for the Neon account',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ConsumptionHistoryPerProjectResponseSchema,
                    PaginationResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'This endpoint is not available. It is only supported with Scale and Business plan accounts.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '404': {
          description: 'Account is not a member of the organization specified by `org_id`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '406': {
          description:
            'The specified `date-time` range is outside the boundaries of the specified `granularity`.\nAdjust your `from` and `to` values or select a different `granularity`.\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          project_ids: Type.Optional(
            Type.Array(Type.String({ pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$' }), {
              minItems: 0,
              maxItems: 100,
            }),
          ),
          from: Type.String({ format: 'date-time' }),
          to: Type.String({ format: 'date-time' }),
          granularity: ConsumptionHistoryGranularitySchema,
          org_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
          include_v1_metrics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
