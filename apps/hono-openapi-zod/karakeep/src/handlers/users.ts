import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z.string(),
                  name: z.string().nullable().exactOptional(),
                  email: z.string().nullable().exactOptional(),
                  image: z.string().nullable().exactOptional(),
                  localUser: z.boolean(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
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
                z.object({
                  numBookmarks: z.number(),
                  numFavorites: z.number(),
                  numArchived: z.number(),
                  numTags: z.number(),
                  numLists: z.number(),
                  numHighlights: z.number(),
                  bookmarksByType: z.object({
                    link: z.number(),
                    text: z.number(),
                    asset: z.number(),
                  }),
                  topDomains: z.array(z.object({ domain: z.string(), count: z.number() })).max(10),
                  totalAssetSize: z.number(),
                  assetsByType: z.array(
                    z.object({ type: z.string(), count: z.number(), totalSize: z.number() }),
                  ),
                  bookmarkingActivity: z.object({
                    thisWeek: z.number(),
                    thisMonth: z.number(),
                    thisYear: z.number(),
                    byHour: z.array(z.object({ hour: z.number(), count: z.number() })),
                    byDayOfWeek: z.array(z.object({ day: z.number(), count: z.number() })),
                  }),
                  tagUsage: z.array(z.object({ name: z.string(), count: z.number() })).max(10),
                  bookmarksBySource: z.array(
                    z.object({
                      source: z
                        .enum([
                          'api',
                          'web',
                          'cli',
                          'mobile',
                          'extension',
                          'singlefile',
                          'rss',
                          'import',
                        ])
                        .nullable(),
                      count: z.number(),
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
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
