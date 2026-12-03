import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const chartHandler = new Hono()
  .get(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (GET)',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          chart: Type.Optional(Type.String()),
          width: Type.Optional(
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
          height: Type.Optional(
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
          format: Type.Optional(Type.String()),
          backgroundColor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (POST)',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          backgroundColor: Type.Optional(
            Type.String({ description: 'The background color of the chart.' }),
          ),
          chart: Type.Optional(
            Type.Object({}, { description: 'The chart configuration in JSON format.' }),
          ),
          format: Type.Optional(
            Type.String({
              description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
            }),
          ),
          height: Type.Optional(
            Type.Integer({ description: 'The height of the chart in pixels.' }),
          ),
          width: Type.Optional(Type.Integer({ description: 'The width of the chart in pixels.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
