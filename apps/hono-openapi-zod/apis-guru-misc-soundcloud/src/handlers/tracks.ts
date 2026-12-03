import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TrackMetadataRequestSchema,
  BadRequestResponse,
  CommentResponse,
  CommentsResponse,
  MetaUsersResponse,
  NotFoundResponse,
  StreamsResponse,
  TooManyRequestsResponse,
  TrackResponse,
  TracksResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
  UsersListResponse,
} from '../components'

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    describeRoute({
      responses: {
        '200': TracksResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': { description: 'Internal Server Error' },
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Performs a track search based on a query',
      tags: ['search'],
    }),
    validator(
      'query',
      z.object({
        q: z.string(),
        ids: z.string().exactOptional(),
        genres: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        bpm: z
          .object({
            from: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Return tracks with at least this bpm value', examples: [123] })
              .exactOptional(),
            to: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Return tracks with at most this bpm value', examples: [456] })
              .exactOptional(),
          })
          .exactOptional(),
        duration: z
          .object({
            from: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Return tracks with at least this duration value',
                examples: [123456],
              })
              .exactOptional(),
            to: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Return tracks with at most this duration value',
                examples: [456789],
              })
              .exactOptional(),
          })
          .exactOptional(),
        created_at: z
          .object({
            from: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                examples: ['2020-12-24T00:00:00.000Z'],
              })
              .exactOptional(),
            to: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                examples: ['2020-12-26T00:00:00.000Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        access: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracks',
    describeRoute({
      responses: { '201': TrackResponse, '400': BadRequestResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Uploads a new track.',
      tags: ['tracks'],
    }),
    validator(
      'form',
      z.object({
        'track[artwork_data]': z.file().exactOptional(),
        'track[asset_data]': z.file(),
        'track[commentable]': z.stringbool().default(true).exactOptional(),
        'track[description]': z.string().exactOptional(),
        'track[downloadable]': z.stringbool().default(true).exactOptional(),
        'track[embeddable_by]': z
          .enum(['all', 'me', 'none'])
          .meta({ description: 'who can embed this track "all", "me", or "none"' })
          .exactOptional(),
        'track[genre]': z.string().exactOptional(),
        'track[isrc]': z.string().exactOptional(),
        'track[label_name]': z.string().exactOptional(),
        'track[license]': z
          .enum([
            'no-rights-reserved',
            'all-rights-reserved',
            'cc-by',
            'cc-by-nc',
            'cc-by-nd',
            'cc-by-sa',
            'cc-by-nc-nd',
            'cc-by-nc-sa',
          ])
          .meta({
            description:
              'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          })
          .exactOptional(),
        'track[permalink]': z.string().exactOptional(),
        'track[purchase_url]': z.string().exactOptional(),
        'track[release]': z.string().exactOptional(),
        'track[release_date]': z
          .string()
          .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
          .exactOptional(),
        'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
        'track[streamable]': z.stringbool().default(true).exactOptional(),
        'track[tag_list]': z
          .string()
          .meta({
            description:
              'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          })
          .exactOptional(),
        'track[title]': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id',
    describeRoute({
      responses: { '200': TrackResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: 'Returns a track.',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ secret_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tracks/:track_id',
    describeRoute({
      responses: { '200': TrackResponse, '400': BadRequestResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Updates a track's information.",
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', TrackMetadataRequestSchema),
    validator(
      'form',
      z.object({
        'track[artwork_data]': z.file().exactOptional(),
        'track[asset_data]': z.file().exactOptional(),
        'track[commentable]': z.stringbool().default(true).exactOptional(),
        'track[description]': z.string().exactOptional(),
        'track[downloadable]': z.stringbool().default(true).exactOptional(),
        'track[embeddable_by]': z
          .enum(['all', 'me', 'none'])
          .meta({ description: 'who can embed this track "all", "me", or "none"' })
          .exactOptional(),
        'track[genre]': z.string().exactOptional(),
        'track[isrc]': z.string().exactOptional(),
        'track[label_name]': z.string().exactOptional(),
        'track[license]': z
          .enum([
            'no-rights-reserved',
            'all-rights-reserved',
            'cc-by',
            'cc-by-nc',
            'cc-by-nd',
            'cc-by-sa',
            'cc-by-nc-nd',
            'cc-by-nc-sa',
          ])
          .meta({
            description:
              'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          })
          .exactOptional(),
        'track[permalink]': z.string().exactOptional(),
        'track[purchase_url]': z.string().exactOptional(),
        'track[release]': z.string().exactOptional(),
        'track[release_date]': z
          .string()
          .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
          .exactOptional(),
        'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
        'track[streamable]': z.stringbool().default(true).exactOptional(),
        'track[tag_list]': z
          .string()
          .meta({
            description:
              'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          })
          .exactOptional(),
        'track[title]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracks/:track_id',
    describeRoute({
      responses: { '200': { description: 'Success' }, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Deletes a track.',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id/comments',
    describeRoute({
      responses: { '200': CommentsResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: 'Returns the comments posted on the track(track_id).',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracks/:track_id/comments',
    describeRoute({
      responses: {
        '201': CommentResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Returns the newly created comment on success',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id/favoriters',
    describeRoute({
      responses: { '200': UsersListResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: 'Returns a list of users who have favorited or liked the track.',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id/related',
    describeRoute({
      responses: { '200': TracksResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: 'Returns all related tracks of track on SoundCloud.',
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        access: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id/reposters',
    describeRoute({
      responses: { '200': MetaUsersResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: "Returns a collection of track's reposters.",
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:track_id/streams',
    describeRoute({
      responses: { '200': StreamsResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: "Returns a track's streamable URLs",
      tags: ['tracks'],
    }),
    validator(
      'param',
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ secret_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
