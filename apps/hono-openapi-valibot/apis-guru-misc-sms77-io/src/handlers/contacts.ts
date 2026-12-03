import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
                ),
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
      v.object({
        action: v.literal('read'),
        json: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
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
    '/contacts',
    describeRoute({
      operationId: 'ContactsPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: [152] }))),
            },
            'text/plain': { schema: resolver(v.pipe(v.string(), v.metadata({ examples: [152] }))) },
          },
          description: 'OK',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      v.object({
        action: v.picklist(['del', 'write']),
        json: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        id: v.optional(v.string()),
        nick: v.optional(v.string()),
        empfaenger: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
