import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CatalogProviderSchema,
  CatalogFunctionSchema,
  CatalogFunctionDetailSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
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

export const catalogHandler = new Hono()
  .get(
    '/catalog/providers',
    describeRoute({
      summary: 'Search the catalog providers',
      description:
        'Returns the APIs Nango supports, with what an agent needs to pick one and set it up. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the matching providers',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(CatalogProviderSchema),
                    pagination: Type.Object({
                      total: Type.Integer(),
                      page: Type.Integer(),
                      limit: Type.Integer(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider',
    describeRoute({
      summary: 'Get a catalog provider',
      description:
        'Returns one provider from the catalog by its slug. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the provider',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: CatalogProviderSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions',
    describeRoute({
      summary: "List a catalog provider's functions",
      description:
        'Returns the prebuilt functions Nango offers for a provider. Requires an environment API key.',
      responses: {
        '200': {
          description: "Successfully returned the provider's functions, sorted by name",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(CatalogFunctionSchema),
                    pagination: Type.Object({
                      total: Type.Integer(),
                      page: Type.Integer(),
                      limit: Type.Integer(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('sync'), Type.Literal('tool')])),
          search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions/:name',
    describeRoute({
      summary: 'Get a catalog function',
      description:
        'Returns one prebuilt function with its input and output schemas. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the function',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: CatalogFunctionDetailSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ provider: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('sync'), Type.Literal('tool')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
