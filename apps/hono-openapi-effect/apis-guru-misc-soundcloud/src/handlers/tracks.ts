import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          ids: Schema.optionalKey(Schema.String),
          genres: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          bpm: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description: 'Return tracks with at least this bpm value',
                    jsonSchemaExamples: [123],
                  }),
              ),
              to: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description: 'Return tracks with at most this bpm value',
                    jsonSchemaExamples: [456],
                  }),
              ),
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description: 'Return tracks with at least this duration value',
                    jsonSchemaExamples: [123456],
                  }),
              ),
              to: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description: 'Return tracks with at most this duration value',
                    jsonSchemaExamples: [456789],
                  }),
              ),
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                  jsonSchemaExamples: ['2020-12-24T00:00:00.000Z'],
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                  jsonSchemaExamples: ['2020-12-26T00:00:00.000Z'],
                }),
              ),
            }),
          ),
          access: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          linked_partitioning: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
          'track[asset_data]': Schema.instanceOf(File),
          'track[commentable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[description]': Schema.optionalKey(Schema.String),
          'track[downloadable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[embeddable_by]': Schema.optionalKey(
            Schema.Literals(['all', 'me', 'none']).annotate({
              description: 'who can embed this track "all", "me", or "none"',
            }),
          ),
          'track[genre]': Schema.optionalKey(Schema.String),
          'track[isrc]': Schema.optionalKey(Schema.String),
          'track[label_name]': Schema.optionalKey(Schema.String),
          'track[license]': Schema.optionalKey(
            Schema.Literals([
              'no-rights-reserved',
              'all-rights-reserved',
              'cc-by',
              'cc-by-nc',
              'cc-by-nd',
              'cc-by-sa',
              'cc-by-nc-nd',
              'cc-by-nc-sa',
            ]).annotate({
              description:
                'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            }),
          ),
          'track[permalink]': Schema.optionalKey(Schema.String),
          'track[purchase_url]': Schema.optionalKey(Schema.String),
          'track[release]': Schema.optionalKey(Schema.String),
          'track[release_date]': Schema.optionalKey(
            Schema.String.annotate({
              description: 'string, formatted as yyyy-mm-dd, representing release date',
            }),
          ),
          'track[sharing]': Schema.Literals(['public', 'private']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('public')),
          ),
          'track[streamable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[tag_list]': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
            }),
          ),
          'track[title]': Schema.String,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ secret_token: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackMetadataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
          'track[asset_data]': Schema.optionalKey(Schema.instanceOf(File)),
          'track[commentable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[description]': Schema.optionalKey(Schema.String),
          'track[downloadable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[embeddable_by]': Schema.optionalKey(
            Schema.Literals(['all', 'me', 'none']).annotate({
              description: 'who can embed this track "all", "me", or "none"',
            }),
          ),
          'track[genre]': Schema.optionalKey(Schema.String),
          'track[isrc]': Schema.optionalKey(Schema.String),
          'track[label_name]': Schema.optionalKey(Schema.String),
          'track[license]': Schema.optionalKey(
            Schema.Literals([
              'no-rights-reserved',
              'all-rights-reserved',
              'cc-by',
              'cc-by-nc',
              'cc-by-nd',
              'cc-by-sa',
              'cc-by-nc-nd',
              'cc-by-nc-sa',
            ]).annotate({
              description:
                'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            }),
          ),
          'track[permalink]': Schema.optionalKey(Schema.String),
          'track[purchase_url]': Schema.optionalKey(Schema.String),
          'track[release]': Schema.optionalKey(Schema.String),
          'track[release_date]': Schema.optionalKey(
            Schema.String.annotate({
              description: 'string, formatted as yyyy-mm-dd, representing release date',
            }),
          ),
          'track[sharing]': Schema.Literals(['public', 'private']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('public')),
          ),
          'track[streamable]': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          'track[tag_list]': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
            }),
          ),
          'track[title]': Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          linked_partitioning: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          linked_partitioning: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ secret_token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
