import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  id: v.string(),
                  name: v.optional(v.nullable(v.string())),
                  email: v.optional(v.nullable(v.string())),
                  image: v.optional(v.nullable(v.string())),
                  localUser: v.boolean(),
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
                v.object({
                  numBookmarks: v.number(),
                  numFavorites: v.number(),
                  numArchived: v.number(),
                  numTags: v.number(),
                  numLists: v.number(),
                  numHighlights: v.number(),
                  bookmarksByType: v.object({
                    link: v.number(),
                    text: v.number(),
                    asset: v.number(),
                  }),
                  topDomains: v.pipe(
                    v.array(v.object({ domain: v.string(), count: v.number() })),
                    v.maxLength(10),
                  ),
                  totalAssetSize: v.number(),
                  assetsByType: v.array(
                    v.object({ type: v.string(), count: v.number(), totalSize: v.number() }),
                  ),
                  bookmarkingActivity: v.object({
                    thisWeek: v.number(),
                    thisMonth: v.number(),
                    thisYear: v.number(),
                    byHour: v.array(v.object({ hour: v.number(), count: v.number() })),
                    byDayOfWeek: v.array(v.object({ day: v.number(), count: v.number() })),
                  }),
                  tagUsage: v.pipe(
                    v.array(v.object({ name: v.string(), count: v.number() })),
                    v.maxLength(10),
                  ),
                  bookmarksBySource: v.array(
                    v.object({
                      source: v.nullable(
                        v.picklist([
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
                      count: v.number(),
                    }),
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
