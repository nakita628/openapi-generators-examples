import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      operationId: 'ContactsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
              ),
            },
            'text/csv': {
              schema: resolver(
                z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
              ),
            },
          },
          description: 'OK (CSV)',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      z.object({
        action: z.literal('read'),
        json: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      operationId: 'ContactsPOST',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string().meta({ examples: [152] })) },
            'text/plain': { schema: resolver(z.string().meta({ examples: [152] })) },
          },
          description: 'OK',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      z.object({
        action: z.enum(['del', 'write']),
        json: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
        id: z.string().exactOptional(),
        nick: z.string().exactOptional(),
        empfaenger: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
