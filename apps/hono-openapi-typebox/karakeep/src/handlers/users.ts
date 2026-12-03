import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    localUser: Type.Boolean(),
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
                toStandardSchemaV1(
                  Type.Object({
                    numBookmarks: Type.Number(),
                    numFavorites: Type.Number(),
                    numArchived: Type.Number(),
                    numTags: Type.Number(),
                    numLists: Type.Number(),
                    numHighlights: Type.Number(),
                    bookmarksByType: Type.Object({
                      link: Type.Number(),
                      text: Type.Number(),
                      asset: Type.Number(),
                    }),
                    topDomains: Type.Array(
                      Type.Object({ domain: Type.String(), count: Type.Number() }),
                      { maxItems: 10 },
                    ),
                    totalAssetSize: Type.Number(),
                    assetsByType: Type.Array(
                      Type.Object({
                        type: Type.String(),
                        count: Type.Number(),
                        totalSize: Type.Number(),
                      }),
                    ),
                    bookmarkingActivity: Type.Object({
                      thisWeek: Type.Number(),
                      thisMonth: Type.Number(),
                      thisYear: Type.Number(),
                      byHour: Type.Array(
                        Type.Object({ hour: Type.Number(), count: Type.Number() }),
                      ),
                      byDayOfWeek: Type.Array(
                        Type.Object({ day: Type.Number(), count: Type.Number() }),
                      ),
                    }),
                    tagUsage: Type.Array(
                      Type.Object({ name: Type.String(), count: Type.Number() }),
                      { maxItems: 10 },
                    ),
                    bookmarksBySource: Type.Array(
                      Type.Object({
                        source: Type.Union([
                          Type.Union([
                            Type.Literal('api'),
                            Type.Literal('web'),
                            Type.Literal('cli'),
                            Type.Literal('mobile'),
                            Type.Literal('extension'),
                            Type.Literal('singlefile'),
                            Type.Literal('rss'),
                            Type.Literal('import'),
                          ]),
                          Type.Null(),
                        ]),
                        count: Type.Number(),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
