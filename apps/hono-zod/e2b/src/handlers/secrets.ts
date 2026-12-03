import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewSecretSchema, SecretUpdateSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
      }),
    ),
    sValidator('json', NewSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    sValidator(
      'param',
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    sValidator(
      'param',
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    ),
    sValidator('json', SecretUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    sValidator(
      'param',
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
