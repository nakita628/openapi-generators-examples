import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const delayHandler = new Hono()
  .get(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delay: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
