import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientsHandler = new Hono()
  .get('/clients/:client', sValidator('param', z.object({ client: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:client',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
          z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
        ),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/clients/:client', sValidator('param', z.object({ client: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              client: z
                .xor([
                  z
                    .string()
                    .meta({
                      description: 'client IP / MAC / hostname / interface',
                      examples: ['127.0.0.1'],
                    }),
                  z
                    .array(z.string())
                    .meta({
                      description: 'array of client IPs / MACs / hostnames / interfaces',
                      examples: [['127.0.0.1', '192.168.2.12']],
                    }),
                ])
                .exactOptional(),
            }),
            z.object({
              comment: z
                .string()
                .nullable()
                .default(null)
                .meta({
                  description: 'User-provided free-text comment for this client',
                  examples: ['Some comment for this client'],
                })
                .exactOptional(),
            }),
          ),
          z.object({
            groups: z
              .array(z.int())
              .default([0])
              .meta({ description: 'Array of group IDs' })
              .exactOptional(),
          }),
        ),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
