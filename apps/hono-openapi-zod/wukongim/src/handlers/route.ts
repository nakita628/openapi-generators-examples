import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IMAddressResponseSchema, BatchIMAddressResponseSchema } from '../components'

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'IM connection addresses',
          content: { 'application/json': { schema: resolver(IMAddressResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        intranet: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    describeRoute({
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'Batch IM connection addresses',
          content: {
            'application/json': { schema: resolver(z.array(BatchIMAddressResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        intranet: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    validator('json', z.array(z.string()).meta({ examples: [['user1', 'user2', 'user3']] })),
    (c) => { throw new Error('Not implemented') },
  )
