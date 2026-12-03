import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      responses: {
        '302': {
          content: { 'application/json': { schema: resolver(type({ 'location?': 'string' })) } },
          description: 'Found',
          headers: {
            Location: { description: 'URL of customer account', schema: { type: 'string' } },
          },
          links: {
            GetCustomer: {
              description: "The 'location' URL contains the customer account\n",
              operationId: 'getCustomer',
              parameters: { account: '$response.body#/location' },
            },
          },
        },
      },
      summary: 'List all customers or find your own account',
      tags: ['customers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account',
    describeRoute({
      operationId: 'getCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'address?': 'string',
                  'balance?': 'number.integer',
                  'city?': 'string',
                  'company_name?': 'string',
                  'company_website?': 'string',
                  'country?': 'string',
                  'creditlimit?': 'string',
                  'email?': 'string',
                  'fax?': 'string',
                  'firstname?': 'string',
                  'lastname?': 'string',
                  'phone?': 'string',
                  'postcode?': 'string',
                  'state?': 'string',
                  'username?': 'number.integer',
                }),
              ),
            },
          },
          description: 'Found',
        },
      },
      summary: 'Represents a customer',
      tags: ['customers'],
    }),
    validator(
      'param',
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'list?': type(
                    Paths1announcementsPostResponses201ContentApplication1jsonSchema,
                  ).array(),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List of announcement audio files',
      tags: ['announcements'],
    }),
    validator(
      'param',
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'OK',
        },
        '404': {
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
          description: 'Not found',
        },
      },
      summary: 'Represents an announcement audio file',
      tags: ['announcements'],
    }),
    validator('param', type({ announcement_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:account/announcements/:announcement_id',
    describeRoute({
      responses: {
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Not found',
        },
        '410': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Gone',
        },
      },
      summary: 'Delete an announcement audio file',
      tags: ['announcements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
