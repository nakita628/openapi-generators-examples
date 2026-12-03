import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BulkResponseSchema, MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes as acquired or watched based on their IDs',
      tags: ['scrobbling'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            episode_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The TVmaze episode ID',
              }),
            ),
            marked_at: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              }),
            ),
            type: Schema.optionalKey(MarkTypeSchema),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scrobble/episodes/:episode_id',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MarkedEpisodeSchema)),
            },
          },
          description: 'this episode is now marked',
        },
        '404': { description: 'this episode does not exist' },
        '422': { description: 'invalid input data' },
      },
      summary: 'Mark an episode as acquired or watched based on its ID',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(MarkedEpisodeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/shows',
    describeRoute({
      description:
        'To specify a show, supply either `tvmaze_id`, `thetvdb_id` or `imdb_id`. To specify an episode, supply either both `season` and `episode`, or `airdate`.\n\nThis endpoint can be used by all users, even without premium.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes within a show as acquired or watched based on their attributes',
      tags: ['scrobbling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvmaze_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          thetvdb_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          imdb_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            airdate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'The episode airdate' }),
            ),
            episode: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'The episode number' }),
            ),
            marked_at: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              }),
            ),
            season: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'The season number' }),
            ),
            type: Schema.optionalKey(MarkTypeSchema),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MarkedEpisodeSchema))),
            },
          },
          description: 'An array of marked episodes',
        },
      },
      summary: 'List watched and acquired episodes for a show',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('episode')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
