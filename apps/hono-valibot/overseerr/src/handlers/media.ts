import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mediaHandler = new Hono()
  .get(
    '/media',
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
              'available',
              'partial',
              'allavailable',
              'processing',
              'pending',
              'deleted',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified', 'mediaAdded']), 'added'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/media/:mediaId', sValidator('param', v.object({ mediaId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/media/:mediaId/:status',
    sValidator(
      'param',
      v.object({
        mediaId: v.string(),
        status: v.picklist(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    sValidator('param', v.object({ mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
