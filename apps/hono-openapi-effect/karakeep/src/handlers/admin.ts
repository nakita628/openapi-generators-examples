import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description: 'Whether the update was successful.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data or attempted to update own user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description: 'The ID of the user to update.',
            jsonSchemaExamples: ['user_123'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['user', 'admin'])),
          bookmarkQuota: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          storageQuota: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          browserCrawlingEnabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }).annotate({
          description: 'User update data',
          jsonSchemaExamples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description: 'Whether the job was triggered successfully.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crawlStatus: Schema.Literals(['success', 'failure', 'pending', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({
              description:
                "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            }),
          runInference: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to run AI inference after crawling.' }),
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 },
          ],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description: 'Whether the job was triggered successfully.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ modifiedWithinSeconds: 3600 }] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description: 'Whether the job was triggered successfully.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tag', 'summarize']).annotate({
            description:
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
          }),
          status: Schema.Literals(['success', 'failure', 'pending', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({
              description:
                "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            }),
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
