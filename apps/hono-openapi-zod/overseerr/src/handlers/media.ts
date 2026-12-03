import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  pageInfo: PageInfoSchema.exactOptional(),
                  results: z.array(MediaInfoSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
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
    validator('param', z.object({ mediaId: z.string() })),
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
      z.object({
        mediaId: z.string(),
        status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      }),
    ),
    validator(
      'json',
      z.object({
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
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
                z.object({
                  data: z
                    .object({
                      playCount7Days: z.number().exactOptional(),
                      playCount30Days: z.number().exactOptional(),
                      playCount: z.number().exactOptional(),
                      users: z.array(UserSchema).exactOptional(),
                    })
                    .exactOptional(),
                  data4k: z
                    .object({
                      playCount7Days: z.number().exactOptional(),
                      playCount30Days: z.number().exactOptional(),
                      playCount: z.number().exactOptional(),
                      users: z.array(UserSchema).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ mediaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
