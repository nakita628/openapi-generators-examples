import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    sValidator('param', type({ userId: type('string').describe('The ID of the user to update.') })),
    sValidator(
      'json',
      type({
        'role?': "'user' | 'admin'",
        'bookmarkQuota?': 'number.integer >= 0 | null',
        'storageQuota?': 'number.integer >= 0 | null',
        'browserCrawlingEnabled?': 'boolean | null',
      }).describe('User update data'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/recrawl',
    sValidator(
      'json',
      type({
        'crawlStatus?': type("'success' | 'failure' | 'pending' | 'all'").describe(
          "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
        ),
        'runInference?': type('boolean').describe('Whether to run AI inference after crawling.'),
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/reindex',
    sValidator(
      'json',
      type({
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/inference',
    sValidator(
      'json',
      type({
        type: type("'tag' | 'summarize'").describe(
          "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
        ),
        'status?': type("'success' | 'failure' | 'pending' | 'all'").describe(
          "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
        ),
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
