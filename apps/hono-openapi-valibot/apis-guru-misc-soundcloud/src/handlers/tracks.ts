import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        q: v.string(),
        ids: v.optional(v.string()),
        genres: v.optional(v.string()),
        tags: v.optional(v.string()),
        bpm: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Return tracks with at least this bpm value'),
                v.metadata({ examples: [123] }),
              ),
              to: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Return tracks with at most this bpm value'),
                v.metadata({ examples: [456] }),
              ),
            }),
          ),
        ),
        duration: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Return tracks with at least this duration value'),
                v.metadata({ examples: [123456] }),
              ),
              to: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Return tracks with at most this duration value'),
                v.metadata({ examples: [456789] }),
              ),
            }),
          ),
        ),
        created_at: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.string(),
                v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later'),
                v.metadata({ examples: ['2020-12-24T00:00:00.000Z'] }),
              ),
              to: v.pipe(
                v.string(),
                v.description(
                  '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                ),
                v.metadata({ examples: ['2020-12-26T00:00:00.000Z'] }),
              ),
            }),
          ),
        ),
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        'track[artwork_data]': v.optional(v.file()),
        'track[asset_data]': v.file(),
        'track[commentable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[description]': v.optional(v.string()),
        'track[downloadable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[embeddable_by]': v.optional(
          v.pipe(
            v.picklist(['all', 'me', 'none']),
            v.description('who can embed this track "all", "me", or "none"'),
          ),
        ),
        'track[genre]': v.optional(v.string()),
        'track[isrc]': v.optional(v.string()),
        'track[label_name]': v.optional(v.string()),
        'track[license]': v.optional(
          v.pipe(
            v.picklist([
              'no-rights-reserved',
              'all-rights-reserved',
              'cc-by',
              'cc-by-nc',
              'cc-by-nd',
              'cc-by-sa',
              'cc-by-nc-nd',
              'cc-by-nc-sa',
            ]),
            v.description(
              'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            ),
          ),
        ),
        'track[permalink]': v.optional(v.string()),
        'track[purchase_url]': v.optional(v.string()),
        'track[release]': v.optional(v.string()),
        'track[release_date]': v.optional(
          v.pipe(
            v.string(),
            v.description('string, formatted as yyyy-mm-dd, representing release date'),
          ),
        ),
        'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
        'track[streamable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[tag_list]': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
            ),
          ),
        ),
        'track[title]': v.string(),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ secret_token: v.string() }))),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', TrackMetadataRequestSchema),
    validator(
      'form',
      v.object({
        'track[artwork_data]': v.optional(v.file()),
        'track[asset_data]': v.optional(v.file()),
        'track[commentable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[description]': v.optional(v.string()),
        'track[downloadable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[embeddable_by]': v.optional(
          v.pipe(
            v.picklist(['all', 'me', 'none']),
            v.description('who can embed this track "all", "me", or "none"'),
          ),
        ),
        'track[genre]': v.optional(v.string()),
        'track[isrc]': v.optional(v.string()),
        'track[label_name]': v.optional(v.string()),
        'track[license]': v.optional(
          v.pipe(
            v.picklist([
              'no-rights-reserved',
              'all-rights-reserved',
              'cc-by',
              'cc-by-nc',
              'cc-by-nd',
              'cc-by-sa',
              'cc-by-nc-nd',
              'cc-by-nc-sa',
            ]),
            v.description(
              'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            ),
          ),
        ),
        'track[permalink]': v.optional(v.string()),
        'track[purchase_url]': v.optional(v.string()),
        'track[release]': v.optional(v.string()),
        'track[release_date]': v.optional(
          v.pipe(
            v.string(),
            v.description('string, formatted as yyyy-mm-dd, representing release date'),
          ),
        ),
        'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
        'track[streamable]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'track[tag_list]': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
            ),
          ),
        ),
        'track[title]': v.optional(v.string()),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ secret_token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
