import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      responses: {
        '302': {
          content: {
            'application/json': {
              schema: resolver(z.object({ location: z.string().exactOptional() })),
            },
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
                z.object({
                  address: z.string().exactOptional(),
                  balance: z.int().exactOptional(),
                  city: z.string().exactOptional(),
                  company_name: z.string().exactOptional(),
                  company_website: z.string().exactOptional(),
                  country: z.string().exactOptional(),
                  creditlimit: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  fax: z.string().exactOptional(),
                  firstname: z.string().exactOptional(),
                  lastname: z.string().exactOptional(),
                  phone: z.string().exactOptional(),
                  postcode: z.string().exactOptional(),
                  state: z.string().exactOptional(),
                  username: z.int().exactOptional(),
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
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  list: z
                    .array(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
                    .exactOptional(),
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
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ error: z.string().exactOptional() })),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Represents an announcement audio file',
      tags: ['announcements'],
    }),
    validator('param', z.object({ announcement_id: z.string() })),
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
