import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserSchema, MediaInfoSchema, PageInfoSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ pageInfo: PageInfoSchema, results: v.array(MediaInfoSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        filter: v.optional(
          v.nullable(
            v.picklist([
              'all',
              'available',
              'partial',
              'allavailable',
              'processing',
              'pending',
              'deleted',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified', 'mediaAdded']), 'added'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:mediaId',
    describeRoute({
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      tags: ['media'],
      responses: { '204': { description: 'Succesfully removed media item' } },
    }),
    validator('param', v.object({ mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media/:mediaId/:status',
    describeRoute({
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: { 'application/json': { schema: resolver(MediaInfoSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        mediaId: v.string(),
        status: v.picklist(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      }),
    ),
    validator(
      'json',
      v.partial(v.object({ is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    describeRoute({
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Users',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        playCount7Days: v.number(),
                        playCount30Days: v.number(),
                        playCount: v.number(),
                        users: v.array(UserSchema),
                      }),
                    ),
                    data4k: v.partial(
                      v.object({
                        playCount7Days: v.number(),
                        playCount30Days: v.number(),
                        playCount: v.number(),
                        users: v.array(UserSchema),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
