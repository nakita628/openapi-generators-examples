import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .meta({ description: 'The ID of the user to update.', examples: ['user_123'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          role: z.enum(['user', 'admin']).exactOptional(),
          bookmarkQuota: z.int().min(0).nullable().exactOptional(),
          storageQuota: z.int().min(0).nullable().exactOptional(),
          browserCrawlingEnabled: z.boolean().nullable().exactOptional(),
        })
        .meta({
          description: 'User update data',
          examples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/recrawl',
    sValidator(
      'json',
      z
        .object({
          crawlStatus: z
            .enum(['success', 'failure', 'pending', 'all'])
            .default('all')
            .meta({
              description:
                "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            })
            .exactOptional(),
          runInference: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether to run AI inference after crawling.' })
            .exactOptional(),
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/reindex',
    sValidator(
      'json',
      z
        .object({
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ modifiedWithinSeconds: 3600 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/inference',
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum(['tag', 'summarize'])
            .meta({
              description:
                "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
            }),
          status: z
            .enum(['success', 'failure', 'pending', 'all'])
            .default('all')
            .meta({
              description:
                "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            })
            .exactOptional(),
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
