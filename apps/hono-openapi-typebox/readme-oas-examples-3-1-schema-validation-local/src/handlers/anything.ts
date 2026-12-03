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

export const anythingHandler = new Hono()
  .get(
    '/anything/numbers',
    describeRoute({
      summary: 'Number validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'id-required': Type.Optional(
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
                    (value) => Number(value) >= 10,
                    () => 'must be >= 10',
                  ),
                  (value) => Number(value) <= 20,
                  () => 'must be <= 20',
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
          'id-optional': Type.Optional(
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
                    (value) => Number(value) >= 10,
                    () => 'must be >= 10',
                  ),
                  (value) => Number(value) <= 20,
                  () => 'must be <= 20',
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
          'id-exclusive-required-schema-v5': Type.Optional(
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
          'id-exclusive-required-schema-v6': Type.Optional(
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
          'id-exclusive-required-schema-v7': Type.Optional(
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
          'id-exclusive-required-schema-v2019': Type.Optional(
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
          'id-exclusive-required-schema-v2020': Type.Optional(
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
          'id-exclusive-optional': Type.Optional(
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
  .get(
    '/anything/strings',
    describeRoute({
      summary: 'String validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'name-length-required': Type.Optional(
            Type.String({
              minLength: 10,
              maxLength: 20,
              examples: ['this is an example'],
              default: 'this is a default',
            }),
          ),
          'name-length-optional': Type.Optional(
            Type.String({
              minLength: 10,
              maxLength: 20,
              examples: ['this is an example'],
              default: 'this is a default',
            }),
          ),
          'name-pattern-required': Type.Optional(
            Type.String({ pattern: 'a\\w+b', examples: ['aEXAMPLEb'], default: 'aDEFAULTb' }),
          ),
          'name-pattern-optional': Type.Optional(
            Type.String({ pattern: 'a\\w+b', examples: ['aEXAMPLEb'], default: 'aDEFAULTb' }),
          ),
          'complex-pattern-required': Type.String({
            pattern:
              '^(?:\\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/jsonschema-formats',
    describeRoute({
      summary: 'Formats defined by JSON Schema',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'date-time': Type.Optional(
            Type.String({
              format: 'date-time',
              examples: ['1996-12-19T16:39:57-08:00'],
              default: '1985-04-12T23:20:50.52Z',
            }),
          ),
          date: Type.Optional(
            Type.String({ format: 'date', examples: ['1996-12-19'], default: '1985-04-12' }),
          ),
          time: Type.Optional(
            Type.String({ format: 'time', examples: ['16:39:57-08:00'], default: '23:20:50.52' }),
          ),
          duration: Type.Optional(Type.String({ examples: ['TBD'], default: 'TBD' })),
          email: Type.Optional(
            Type.String({
              format: 'email',
              examples: ['example@readme.io'],
              default: 'default@readme.io',
            }),
          ),
          'idn-email': Type.Optional(
            Type.String({ examples: ['अजय@डाटा.भारत'], default: '用户@例子.广告' }),
          ),
          hostname: Type.Optional(Type.String({ examples: ['readme.com'], default: 'readme.io' })),
          'idn-hostname': Type.Optional(
            Type.String({ examples: ['Bücher.example'], default: 'Bücher.example' }),
          ),
          ipv4: Type.Optional(
            Type.String({ format: 'ipv4', examples: ['127.0.0.1'], default: '127.0.0.1' }),
          ),
          ipv6: Type.Optional(
            Type.String({
              format: 'ipv6',
              examples: ['0:0:0:0:0:0:0:1'],
              default: '0:0:0:0:0:0:0:1',
            }),
          ),
          uri: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['mailto:John.Doe@example.com'],
              default: 'http://www.ietf.org/rfc/rfc2396.txt',
            }),
          ),
          'uri-reference': Type.Optional(
            Type.String({ examples: ['/example'], default: '/default' }),
          ),
          iri: Type.Optional(
            Type.String({
              examples: ['https://en.wiktionary.org/wiki/ῥόδον'],
              default: 'https://en.wiktionary.org/wiki/Ῥόδος',
            }),
          ),
          'iri-reference': Type.Optional(
            Type.String({ examples: ['/wiki/ῥόδον'], default: '/wiki/Ῥόδος' }),
          ),
          uuid: Type.Optional(
            Type.String({
              format: 'uuid',
              examples: ['123e4567-e89b-12d3-a456-426652340000'],
              default: '123e4567-e89b-12d3-a456-426614174000',
            }),
          ),
          'uri-template': Type.Optional(
            Type.String({
              examples: ['http://example.com/dictionary/{term:1}/{term}'],
              default: 'http://example.com/search{?q,lang}',
            }),
          ),
          'json-pointer': Type.Optional(Type.String({ examples: ['#/a~1b'], default: '#/foo' })),
          'relative-json-pointer': Type.Optional(
            Type.String({ examples: ['2/foo/0'], default: '1/nested/objects' }),
          ),
          regex: Type.Optional(Type.String({ examples: ['/[Ee]xample/'], default: '/default/' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/oas-formats',
    describeRoute({
      summary: 'Formats defined by OAS',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          int32: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12345' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          int64: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3000000000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          float: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          double: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '3000000000',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          byte: Type.Optional(Type.String()),
          binary: Type.Optional(Type.String()),
          password: Type.Optional(Type.String({ examples: ['******'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/booleans',
    describeRoute({
      summary: 'Booleans',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'tf-required': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'tf-optional': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
