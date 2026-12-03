import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          cidr: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Number of host tokens to create'),
              v.metadata({ examples: [['127.0.0.1/32']] }),
            ),
          ),
          count: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of host tokens to create'),
              v.metadata({ examples: [2] }),
            ),
          ),
          expiration: v.pipe(
            v.string(),
            v.description('`ISO 8601 datetime` denoting a requested expiration time.'),
            v.metadata({ examples: ['2017-08-04T22:27:20+00:00'] }),
          ),
          host_factory: v.pipe(
            v.string(),
            v.description('Fully qualified host factory ID'),
            v.metadata({ examples: ['myorg:host_factory:hf-db'] }),
          ),
        }),
        v.metadata({
          examples: [
            { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    sValidator(
      'param',
      v.object({
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
