import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    describeRoute({
      operationId: 'getCurrentUser',
      description:
        'Retrieve profile information for the currently authenticated user, including their name, email, and avatar.',
      summary: 'Get current user info',
      tags: ['Users'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: "The current user's profile information.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    image: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    localUser: Schema.Boolean,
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/stats',
    describeRoute({
      operationId: 'getCurrentUserStats',
      description:
        'Retrieve usage statistics for the currently authenticated user, including bookmark counts by type, top domains, tag usage, bookmarking activity patterns, and storage usage.',
      summary: 'Get current user stats',
      tags: ['Users'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Detailed usage statistics for the current user.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    numBookmarks: Schema.Number,
                    numFavorites: Schema.Number,
                    numArchived: Schema.Number,
                    numTags: Schema.Number,
                    numLists: Schema.Number,
                    numHighlights: Schema.Number,
                    bookmarksByType: Schema.Struct({
                      link: Schema.Number,
                      text: Schema.Number,
                      asset: Schema.Number,
                    }),
                    topDomains: Schema.Array(
                      Schema.Struct({ domain: Schema.String, count: Schema.Number }),
                    ).check(Schema.isMaxLength(10)),
                    totalAssetSize: Schema.Number,
                    assetsByType: Schema.Array(
                      Schema.Struct({
                        type: Schema.String,
                        count: Schema.Number,
                        totalSize: Schema.Number,
                      }),
                    ),
                    bookmarkingActivity: Schema.Struct({
                      thisWeek: Schema.Number,
                      thisMonth: Schema.Number,
                      thisYear: Schema.Number,
                      byHour: Schema.Array(
                        Schema.Struct({ hour: Schema.Number, count: Schema.Number }),
                      ),
                      byDayOfWeek: Schema.Array(
                        Schema.Struct({ day: Schema.Number, count: Schema.Number }),
                      ),
                    }),
                    tagUsage: Schema.Array(
                      Schema.Struct({ name: Schema.String, count: Schema.Number }),
                    ).check(Schema.isMaxLength(10)),
                    bookmarksBySource: Schema.Array(
                      Schema.Struct({
                        source: Schema.NullOr(
                          Schema.Literals([
                            'api',
                            'web',
                            'cli',
                            'mobile',
                            'extension',
                            'singlefile',
                            'rss',
                            'import',
                          ]),
                        ),
                        count: Schema.Number,
                      }),
                    ),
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
