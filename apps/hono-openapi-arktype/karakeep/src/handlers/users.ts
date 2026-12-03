import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  id: 'string',
                  'name?': 'string | null',
                  'email?': 'string | null',
                  'image?': 'string | null',
                  localUser: 'boolean',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
                type({
                  numBookmarks: 'number',
                  numFavorites: 'number',
                  numArchived: 'number',
                  numTags: 'number',
                  numLists: 'number',
                  numHighlights: 'number',
                  bookmarksByType: type({ link: 'number', text: 'number', asset: 'number' }),
                  topDomains: type(type(type({ domain: 'string', count: 'number' })).array()).and(
                    type('unknown[] <= 10'),
                  ),
                  totalAssetSize: 'number',
                  assetsByType: type(
                    type({ type: 'string', count: 'number', totalSize: 'number' }),
                  ).array(),
                  bookmarkingActivity: type({
                    thisWeek: 'number',
                    thisMonth: 'number',
                    thisYear: 'number',
                    byHour: type(type({ hour: 'number', count: 'number' })).array(),
                    byDayOfWeek: type(type({ day: 'number', count: 'number' })).array(),
                  }),
                  tagUsage: type(type(type({ name: 'string', count: 'number' })).array()).and(
                    type('unknown[] <= 10'),
                  ),
                  bookmarksBySource: type(
                    type({
                      source:
                        "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
                      count: 'number',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
