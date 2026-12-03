import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({ description: 'Whether the update was successful.' }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — invalid input data or attempted to update own user.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'User not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({
            description: 'The ID of the user to update.',
            examples: ['user_123'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
            examples: [
              { crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 },
            ],
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '403': {
          description: 'Forbidden — admin access required.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
