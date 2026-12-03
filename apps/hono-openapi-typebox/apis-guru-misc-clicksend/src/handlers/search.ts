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

export const searchHandler = new Hono().get(
  '/search/contacts-lists?q=:q',
  describeRoute({
    description: '',
    operationId: 'Search Contacts-Lists',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    current_page: 1,
                    data: [
                      {
                        contact: '+16783270696',
                        contacts_count: null,
                        id: 552807,
                        name: 'Gorne',
                        type: 'contact',
                      },
                      {
                        contact: 'GHPAJCCVGMTD9BLA',
                        contacts_count: 3,
                        id: 428,
                        name: 'Gorne',
                        type: 'list',
                      },
                    ],
                    from: 1,
                    last_page: 1,
                    next_page_url: null,
                    per_page: 15,
                    prev_page_url: null,
                    to: 2,
                    total: 2,
                  },
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'Here are some search result.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Search Contacts-Lists',
    tags: ['Search'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ q: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
