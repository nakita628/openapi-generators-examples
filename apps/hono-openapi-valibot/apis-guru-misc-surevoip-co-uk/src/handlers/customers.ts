import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      responses: {
        '302': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ location: v.string() }))) },
          },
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
                v.partial(
                  v.object({
                    address: v.string(),
                    balance: v.pipe(v.number(), v.integer()),
                    city: v.string(),
                    company_name: v.string(),
                    company_website: v.string(),
                    country: v.string(),
                    creditlimit: v.string(),
                    email: v.string(),
                    fax: v.string(),
                    firstname: v.string(),
                    lastname: v.string(),
                    phone: v.string(),
                    postcode: v.string(),
                    state: v.string(),
                    username: v.pipe(v.number(), v.integer()),
                  }),
                ),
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
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.partial(
                  v.object({
                    list: v.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
                  }),
                ),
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
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ error: v.string() }))) },
          },
          description: 'Not found',
        },
      },
      summary: 'Represents an announcement audio file',
      tags: ['announcements'],
    }),
    validator('param', v.object({ announcement_id: v.string() })),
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
