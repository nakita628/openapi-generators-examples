import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const announcementsHandler = new Hono()
  .get(
    '/announcements',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
            },
            'text/xml': {
              schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
            },
          },
          description: 'Return Status OK and/or resource list',
        },
      },
      summary: 'List global announcements',
      tags: ['announcements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/announcements',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'announcement?': type({
                    'creation_date?': 'string',
                    'description?': 'string',
                    'file_internal?': 'string',
                    'filename?': 'string',
                    'id?': 'string',
                    'size?': 'number.integer',
                    'src_ip_address?': 'string',
                    'url?': type({ 'download?': 'string', 'href?': 'string', 'title?': 'string' }),
                  }),
                }),
              ),
            },
          },
          description: 'File created on filesystem.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({ errors: type(type({ field: 'string', message: 'string[]' })).array() }),
              ),
            },
          },
          description: 'Bad data',
        },
        '403': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description:
            'Sorry, you have reached your max quota of 10 announcement files. Please delete some.',
        },
        '500': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Problem saving file',
        },
      },
      summary: 'Add a new announcement audio file',
      tags: ['announcements'],
    }),
    validator('form', type({ 'description?': 'string', 'file?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
