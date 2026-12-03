import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BulkResponseSchema, MarkTypeSchema, MarkedEpisodeSchema } from '../components'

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

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes as acquired or watched based on their IDs',
      tags: ['scrobbling'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            episode_id: Type.Optional(Type.Integer({ description: 'The TVmaze episode ID' })),
            marked_at: Type.Optional(
              Type.Integer({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              }),
            ),
            type: Type.Optional(MarkTypeSchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MarkedEpisodeSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          episode_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MarkedEpisodeSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes within a show as acquired or watched based on their attributes',
      tags: ['scrobbling'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tvmaze_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          thetvdb_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          imdb_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            airdate: Type.Optional(
              Type.String({ format: 'date', description: 'The episode airdate' }),
            ),
            episode: Type.Optional(Type.Integer({ description: 'The episode number' })),
            marked_at: Type.Optional(
              Type.Integer({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              }),
            ),
            season: Type.Optional(Type.Integer({ description: 'The season number' })),
            type: Type.Optional(MarkTypeSchema),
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
              schema: resolver(toStandardSchemaV1(Type.Array(MarkedEpisodeSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          show_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('episode')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
