import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaInfoSchema).array() }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?':
          "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
        'sort?': "'added' | 'modified' | 'mediaAdded'",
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
    validator('param', type({ mediaId: 'string' })),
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
      type({
        mediaId: 'string',
        status: "'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'",
      }),
    ),
    validator('json', type({ 'is4k?': 'boolean' })),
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
                type({
                  'data?': type({
                    'playCount7Days?': 'number',
                    'playCount30Days?': 'number',
                    'playCount?': 'number',
                    'users?': type(UserSchema).array(),
                  }),
                  'data4k?': type({
                    'playCount7Days?': 'number',
                    'playCount30Days?': 'number',
                    'playCount?': 'number',
                    'users?': type(UserSchema).array(),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ mediaId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
