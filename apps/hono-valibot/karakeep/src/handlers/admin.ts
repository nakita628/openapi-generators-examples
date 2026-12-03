import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to update.'),
          v.metadata({ examples: ['user_123'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            role: v.picklist(['user', 'admin']),
            bookmarkQuota: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            storageQuota: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            browserCrawlingEnabled: v.nullable(v.boolean()),
          }),
        ),
        v.description('User update data'),
        v.metadata({
          examples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/recrawl',
    sValidator(
      'json',
      v.pipe(
        v.object({
          crawlStatus: v.pipe(
            v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
            v.description(
              "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            ),
          ),
          runInference: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to run AI inference after crawling.'),
          ),
          modifiedWithinSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/reindex',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            modifiedWithinSeconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ modifiedWithinSeconds: 3600 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/inference',
    sValidator(
      'json',
      v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['tag', 'summarize']),
            v.description(
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
            ),
          ),
          status: v.pipe(
            v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
            v.description(
              "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            ),
          ),
          modifiedWithinSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
