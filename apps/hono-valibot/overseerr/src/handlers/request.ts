import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const requestHandler = new Hono()
  .get(
    '/request',
    sValidator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        filter: v.optional(
          v.nullable(
            v.picklist([
              'all',
              'approved',
              'available',
              'pending',
              'processing',
              'unavailable',
              'failed',
              'deleted',
              'completed',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified']), 'added'),
        requestedBy: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    sValidator(
      'json',
      v.object({
        mediaType: v.pipe(v.picklist(['movie', 'tv']), v.metadata({ examples: ['movie'] })),
        mediaId: v.pipe(v.number(), v.metadata({ examples: [123] })),
        tvdbId: v.optional(v.pipe(v.number(), v.metadata({ examples: [123] }))),
        seasons: v.optional(
          v.union([v.array(v.pipe(v.number(), v.minValue(0))), v.literal('all')]),
        ),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/request/count', (c) => { throw new Error('Not implemented') })
  .get('/request/:requestId', sValidator('param', v.object({ requestId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/request/:requestId',
    sValidator('param', v.object({ requestId: v.string() })),
    sValidator(
      'json',
      v.object({
        mediaType: v.picklist(['movie', 'tv']),
        seasons: v.optional(v.array(v.pipe(v.number(), v.minValue(0)))),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    sValidator('param', v.object({ requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    sValidator(
      'param',
      v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    sValidator(
      'param',
      v.object({
        requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.picklist(['approve', 'decline']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
