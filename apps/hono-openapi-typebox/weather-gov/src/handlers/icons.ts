import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BinaryFileSchema, JsonLdContextSchema, ErrorResponse } from '../components'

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

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'icons',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'image/png': { schema: resolver(toStandardSchemaV1(BinaryFileSchema)) } },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ set: Type.String(), timeOfDay: Type.String(), first: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('large')]),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 10,
                    () => 'must be >= 10',
                  ),
                  (value) => Number(value) <= 500,
                  () => 'must be <= 500',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
          fontsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2,
                  () => 'must be >= 2',
                ),
                (value) => Number(value) <= 24,
                () => 'must be <= 24',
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
    '/icons/:set/:timeOfDay/:first/:second',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'iconsDualCondition',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'image/png': { schema: resolver(toStandardSchemaV1(BinaryFileSchema)) } },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          set: Type.String(),
          timeOfDay: Type.String(),
          first: Type.String(),
          second: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('large')]),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 10,
                    () => 'must be >= 10',
                  ),
                  (value) => Number(value) <= 500,
                  () => 'must be <= 500',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
          fontsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2,
                  () => 'must be >= 2',
                ),
                (value) => Number(value) <= 24,
                () => 'must be <= 24',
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
    '/icons',
    describeRoute({
      description:
        'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
      operationId: 'icons_summary',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      '@context': Type.Optional(JsonLdContextSchema),
                      icons: Type.Record(
                        Type.String(),
                        Type.Object(
                          { description: Type.String() },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
