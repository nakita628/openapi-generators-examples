import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PersonListSchema, PersonNameSchema } from '../components'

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

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    describeRoute({
      description: 'Returns a list of all person records',
      operationId: 'drillers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PersonListSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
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
          offset: Type.Optional(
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
  .get(
    '/drillers/names/',
    describeRoute({
      description: 'Search for a person in the Register',
      operationId: 'drillers_names_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PersonNameSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/drillers/:person_guid/files/',
    describeRoute({
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'drillers_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    private: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    public: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['drillers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ person_guid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
