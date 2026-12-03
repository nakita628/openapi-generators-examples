import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    describeRoute({
      operationId: 'adminUpdateUser',
      description:
        "Update a user's role, bookmark quota, storage quota, or browser crawling setting. Requires admin role. You cannot update your own user account via this endpoint.",
      summary: 'Update a user (admin)',
      tags: ['Admin'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'User updated successfully.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  success: v.pipe(v.boolean(), v.description('Whether the update was successful.')),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data or attempted to update own user.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'User not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to update.'),
          v.metadata({ examples: ['user_123'] }),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'adminTriggerRecrawl',
      description:
        'Trigger a recrawl of link bookmarks. You can filter by crawl status to target specific bookmarks (e.g., only failed ones) and by how recently they were modified. Optionally run AI inference after crawling. Requires admin role.',
      summary: 'Trigger recrawl of links (admin)',
      tags: ['Admin'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Recrawl jobs triggered successfully.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  success: v.pipe(
                    v.boolean(),
                    v.description('Whether the job was triggered successfully.'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'adminTriggerReindex',
      description:
        'Trigger a reindex of bookmarks in the search engine. Without modifiedWithinSeconds, this clears the existing index and re-queues all bookmarks. When set, only bookmarks modified within that many seconds are re-queued and the existing index is preserved. Requires admin role.',
      summary: 'Trigger reindex of all bookmarks (admin)',
      tags: ['Admin'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Reindex jobs triggered successfully.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  success: v.pipe(
                    v.boolean(),
                    v.description('Whether the job was triggered successfully.'),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'adminTriggerInference',
      description:
        'Trigger AI inference (tagging or summarization) on bookmarks. You can filter by status and by how recently bookmarks were modified. Requires admin role.',
      summary: 'Trigger AI inference on bookmarks (admin)',
      tags: ['Admin'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Inference jobs triggered successfully.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  success: v.pipe(
                    v.boolean(),
                    v.description('Whether the job was triggered successfully.'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
