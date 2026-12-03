import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          description: 'The ID of the user to update.',
          examples: ['user_123'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.Optional(Type.Union([Type.Literal('user'), Type.Literal('admin')])),
          bookmarkQuota: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
          storageQuota: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
          browserCrawlingEnabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        },
        {
          description: 'User update data',
          examples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/recrawl',
    tbValidator(
      'json',
      Type.Object(
        {
          crawlStatus: Type.Optional(
            Type.Union(
              [
                Type.Literal('success'),
                Type.Literal('failure'),
                Type.Literal('pending'),
                Type.Literal('all'),
              ],
              {
                description:
                  "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
                default: 'all',
              },
            ),
          ),
          runInference: Type.Optional(
            Type.Boolean({
              description: 'Whether to run AI inference after crawling.',
              default: false,
            }),
          ),
          modifiedWithinSeconds: Type.Optional(
            Type.Integer({
              exclusiveMinimum: 0,
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        },
        {
          examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/reindex',
    tbValidator(
      'json',
      Type.Object(
        {
          modifiedWithinSeconds: Type.Optional(
            Type.Integer({
              exclusiveMinimum: 0,
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        },
        { examples: [{ modifiedWithinSeconds: 3600 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/jobs/trigger/inference',
    tbValidator(
      'json',
      Type.Object(
        {
          type: Type.Union([Type.Literal('tag'), Type.Literal('summarize')], {
            description:
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
          }),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('success'),
                Type.Literal('failure'),
                Type.Literal('pending'),
                Type.Literal('all'),
              ],
              {
                description:
                  "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
                default: 'all',
              },
            ),
          ),
          modifiedWithinSeconds: Type.Optional(
            Type.Integer({
              exclusiveMinimum: 0,
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        },
        { examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
