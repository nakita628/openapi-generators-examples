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

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  describeRoute({
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'id-exclusive-required': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '12',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) > 10,
                  () => 'must be > 10',
                ),
                (value) => Number(value) < 20,
                () => 'must be < 20',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 2) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 2),
                      Math.abs(remainder + 2),
                    ) < 1e-10)(number % 2))(Number(value)),
              () => 'must be multiple of 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'id-exclusive-required-schema-v4': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '12',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) > 10,
                  () => 'must be > 10',
                ),
                (value) => Number(value) < 20,
                () => 'must be < 20',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 2) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 2),
                      Math.abs(remainder + 2),
                    ) < 1e-10)(number % 2))(Number(value)),
              () => 'must be multiple of 2',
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
