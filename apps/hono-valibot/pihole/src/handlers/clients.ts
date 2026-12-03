import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clientsHandler = new Hono()
  .get('/clients/:client', sValidator('param', v.object({ client: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:client',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'json',
      v.intersect([
        v.intersect([
          v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
          v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/clients/:client', sValidator('param', v.object({ client: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    sValidator(
      'json',
      v.intersect([
        v.intersect([
          v.partial(
            v.object({
              client: v.union([
                v.pipe(
                  v.string(),
                  v.description('client IP / MAC / hostname / interface'),
                  v.metadata({ examples: ['127.0.0.1'] }),
                ),
                v.pipe(
                  v.array(v.string()),
                  v.description('array of client IPs / MACs / hostnames / interfaces'),
                  v.metadata({ examples: [['127.0.0.1', '192.168.2.12']] }),
                ),
              ]),
            }),
          ),
          v.object({
            comment: v.pipe(
              v.optional(v.nullable(v.string()), null),
              v.description('User-provided free-text comment for this client'),
              v.metadata({ examples: ['Some comment for this client'] }),
            ),
          }),
          v.object({
            groups: v.pipe(
              v.optional(v.array(v.pipe(v.number(), v.integer())), [0]),
              v.description('Array of group IDs'),
            ),
          }),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    sValidator(
      'query',
      v.object({
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
