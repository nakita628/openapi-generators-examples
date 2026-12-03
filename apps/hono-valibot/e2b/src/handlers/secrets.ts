import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NewSecretSchema, SecretUpdateSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
    ),
    sValidator('json', NewSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    sValidator(
      'param',
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    sValidator(
      'param',
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
      }),
    ),
    sValidator('json', SecretUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    sValidator(
      'param',
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
