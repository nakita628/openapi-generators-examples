import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        intranet: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
            'application/json': { schema: resolver(v.array(BatchIMAddressResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        intranet: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
