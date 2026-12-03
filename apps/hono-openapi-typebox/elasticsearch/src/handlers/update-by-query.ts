import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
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

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  describeRoute({
    tags: ['document'],
    summary: 'Throttle an update by query operation',
    description:
      'Change the number of requests per second for a particular update by query operation.\nRethrottling that speeds up the query takes effect immediately but rethrotting that slows down the query takes effect after completing the current batch to prevent scroll timeouts.\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
    operationId: 'update-by-query-rethrottle',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  nodes: Type.Record(
                    Type.String(),
                    GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ task_id: TypesIdSchema }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        requests_per_second: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
