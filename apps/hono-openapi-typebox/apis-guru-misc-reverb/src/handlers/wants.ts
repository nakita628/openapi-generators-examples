import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const wantsHandler = new Hono()
  .get(
    '/wants',
    describeRoute({
      description: 'A list of wanted items by the user',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'A list of wanted items by the user',
      tags: ['wants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wants/:id',
    describeRoute({
      description: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      tags: ['wants'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wants/:id',
    describeRoute({
      description: 'Unmark an item wanted.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unmark an item wanted.',
      tags: ['wants'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
