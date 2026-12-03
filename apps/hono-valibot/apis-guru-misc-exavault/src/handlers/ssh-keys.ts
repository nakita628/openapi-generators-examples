import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        publicKey: v.pipe(
          v.string(),
          v.description(
            'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
          ),
        ),
        userId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the user to assign the new key to. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
