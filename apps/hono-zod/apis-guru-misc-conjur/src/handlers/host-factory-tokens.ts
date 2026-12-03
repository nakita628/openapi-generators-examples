import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          cidr: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Number of host tokens to create', examples: [['127.0.0.1/32']] })
            .exactOptional(),
          count: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of host tokens to create', examples: [2] })
            .exactOptional(),
          expiration: z
            .string()
            .meta({
              description: '`ISO 8601 datetime` denoting a requested expiration time.',
              examples: ['2017-08-04T22:27:20+00:00'],
            }),
          host_factory: z
            .string()
            .meta({
              description: 'Fully qualified host factory ID',
              examples: ['myorg:host_factory:hf-db'],
            }),
        })
        .meta({
          examples: [
            { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    sValidator(
      'param',
      z.object({
        token: z
          .string()
          .meta({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
