import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, LabelValuesOutputBodySchema } from '../components'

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

export const labelHandler = new Hono().get(
  '/label/:name/values',
  describeRoute({
    tags: ['labels'],
    summary: 'Get label values',
    operationId: 'label-values',
    responses: {
      '200': {
        description: 'Label values retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LabelValuesOutputBodySchema)),
            examples: {
              labelValues: {
                summary: 'List of values for a label',
                value: {
                  data: [
                    'alertmanager',
                    'blackbox',
                    'caddy',
                    'cadvisor',
                    'grafana',
                    'node',
                    'prometheus',
                    'random',
                  ],
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving label values.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        'match[]': Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
