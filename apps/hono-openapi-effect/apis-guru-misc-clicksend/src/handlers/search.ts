import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
