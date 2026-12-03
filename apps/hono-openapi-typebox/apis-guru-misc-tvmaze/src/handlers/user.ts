import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EpisodeVoteSchema,
  MarkedEpisodeSchema,
  NetworkFollowSchema,
  PersonFollowSchema,
  ShowFollowSchema,
  ShowVoteSchema,
  TagSchema,
  TagInstanceSchema,
  WebchannelFollowSchema,
} from '../components'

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

export const userHandler = new Hono()
  .get(
    '/user/episodes',
    describeRoute({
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
      summary: 'List the marked episodes',
      tags: ['marked episodes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          show_id: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MarkedEpisodeSchema)) },
          },
          description: 'The marked episode',
        },
        '404': { description: 'This episode is not marked' },
      },
      summary: 'Check if an episode is marked',
      tags: ['marked episodes'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/episodes/:episode_id',
    describeRoute({
      description: 'Set `marked_at` to `NULL` or leave it out to use the current time.',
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
      summary: 'Mark an episode',
      tags: ['marked episodes'],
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
  .delete(
    '/user/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': { description: 'the episode is now unmarked' },
        '404': { description: 'this episode was not marked' },
      },
      summary: 'Unmark an episode',
      tags: ['marked episodes'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/networks',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetworkFollowSchema))),
            },
          },
          description: 'An array of followed networks',
        },
      },
      summary: 'List the followed networks',
      tags: ['followed networks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('network')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/networks/:network_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetworkFollowSchema)) },
          },
          description: 'The followed network',
        },
        '404': { description: 'this network is not followed' },
      },
      summary: 'Check if a network is followed',
      tags: ['followed networks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          network_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/networks/:network_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetworkFollowSchema)) },
          },
          description: 'this network is now followed',
        },
        '404': { description: 'this network does not exist' },
      },
      summary: 'Follow a network',
      tags: ['followed networks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          network_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/networks/:network_id',
    describeRoute({
      responses: {
        '200': { description: 'the network is now unfollowed' },
        '404': { description: 'this network was not followed' },
      },
      summary: 'Unfollow a network',
      tags: ['followed networks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          network_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/people',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PersonFollowSchema))),
            },
          },
          description: 'An array of followed people',
        },
      },
      summary: 'List the followed people',
      tags: ['followed people'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('person')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/people/:person_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonFollowSchema)) },
          },
          description: 'The followed person',
        },
        '404': { description: 'this person is not followed' },
      },
      summary: 'Check if a person is followed',
      tags: ['followed people'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          person_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/people/:person_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonFollowSchema)) },
          },
          description: 'this person is now followed',
        },
        '404': { description: 'this person does not exist' },
      },
      summary: 'Follow a person',
      tags: ['followed people'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          person_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/people/:person_id',
    describeRoute({
      responses: {
        '200': { description: 'the person is now unfollowed' },
        '404': { description: 'this person was not followed' },
      },
      summary: 'Unfollow a person',
      tags: ['followed people'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          person_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/shows',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ShowFollowSchema))),
            },
          },
          description: 'An array of followed shows',
        },
      },
      summary: 'List the followed shows',
      tags: ['followed shows'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('show')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShowFollowSchema)) },
          },
          description: 'The followed show',
        },
        '404': { description: 'This show is not followed' },
      },
      summary: 'Check if a show is followed',
      tags: ['followed shows'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShowFollowSchema)) },
          },
          description: 'This show is now followed',
        },
        '404': { description: 'This show does not exist' },
      },
      summary: 'Follow a show',
      tags: ['followed shows'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/shows/:show_id',
    describeRoute({
      responses: {
        '200': { description: 'The show is now unfollowed' },
        '404': { description: 'This show was not followed' },
      },
      summary: 'Unfollow a show',
      tags: ['followed shows'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/webchannels',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WebchannelFollowSchema))),
            },
          },
          description: 'An array of followed webchannels',
        },
      },
      summary: 'List the followed webchannels',
      tags: ['followed webchannels'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('webchannel')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/webchannels/:webchannel_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebchannelFollowSchema)) },
          },
          description: 'The followed webchannel',
        },
        '404': { description: 'this webchannel is not followed' },
      },
      summary: 'Check if a webchannel is followed',
      tags: ['followed webchannels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webchannel_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/webchannels/:webchannel_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebchannelFollowSchema)) },
          },
          description: 'this webchannel is now followed',
        },
        '404': { description: 'this webchannel does not exist' },
      },
      summary: 'Follow a webchannel',
      tags: ['followed webchannels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webchannel_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/webchannels/:webchannel_id',
    describeRoute({
      responses: {
        '200': { description: 'the webchannel is now unfollowed' },
        '404': { description: 'this webchannel was not followed' },
      },
      summary: 'Unfollow a webchannel',
      tags: ['followed webchannels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webchannel_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/tags',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
          },
          description: 'An array of tags',
        },
      },
      summary: 'List all tags',
      tags: ['tagged shows'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/tags',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: 'The newly created tag',
        },
        '422': { description: 'invalid input data' },
      },
      summary: 'Create a new tag',
      tags: ['tagged shows'],
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/tags/:tag_id',
    describeRoute({
      responses: {
        '200': { description: 'The tag was deleted' },
        '404': { description: 'The tag does not exist' },
      },
      summary: 'Delete a specific tag',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tag_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/tags/:tag_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: 'The tag was updated',
        },
        '404': { description: 'The tag does not exist' },
        '422': { description: 'The tag could not be updated' },
      },
      summary: 'Update a specific tag',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tag_id: Codec(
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
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/tags/:tag_id/shows',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagInstanceSchema))),
            },
          },
          description: 'A list of tagged shows',
        },
        '404': { description: 'The tag does not exist' },
      },
      summary: 'List all shows under this tag',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tag_id: Codec(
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
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('show')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/tags/:tag_id/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagInstanceSchema)) },
          },
          description: 'The show was tagged',
        },
        '404': { description: 'The show or tag does not exist' },
      },
      summary: 'Tag a show',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tag_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/tags/:tag_id/shows/:show_id',
    describeRoute({
      responses: {
        '200': { description: 'The show was untagged' },
        '404': { description: 'The show was not tagged' },
      },
      summary: 'Untag a show',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tag_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/episodes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EpisodeVoteSchema))),
            },
          },
          description: 'An array of episode votes',
        },
      },
      summary: 'List the episodes voted for',
      tags: ['voted episodes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EpisodeVoteSchema)) },
          },
          description: 'The episode vote',
        },
        '404': { description: 'This episode is not voted for' },
      },
      summary: 'Check if an episode is voted for',
      tags: ['voted episodes'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/votes/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EpisodeVoteSchema)) },
          },
          description: 'This episode is now voted for',
        },
        '404': { description: 'This episode does not exist' },
        '422': { description: 'Invalid vote' },
      },
      summary: 'Vote for an episode',
      tags: ['voted episodes'],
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
    validator('json', toStandardSchemaV1(EpisodeVoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/votes/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': { description: 'The episode vote is now removed' },
        '404': { description: 'This episode was not voted for' },
      },
      summary: 'Remove an episode vote',
      tags: ['voted episodes'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/shows',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ShowVoteSchema))),
            },
          },
          description: 'An array of show votes',
        },
      },
      summary: 'List the shows voted for',
      tags: ['voted shows'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('show')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShowVoteSchema)) } },
          description: 'The show vote',
        },
        '404': { description: 'This show is not voted for' },
      },
      summary: 'Check if a show is voted for',
      tags: ['voted shows'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/votes/shows/:show_id',
    describeRoute({
      description: 'Set `voted_at` to `NULL` or leave it out to use the current time.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShowVoteSchema)) } },
          description: 'This show is now voted for',
        },
        '404': { description: 'This show does not exist' },
        '422': { description: 'Invalid vote' },
      },
      summary: 'Vote for a show',
      tags: ['voted shows'],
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
    validator('json', toStandardSchemaV1(ShowVoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/votes/shows/:show_id',
    describeRoute({
      responses: {
        '200': { description: 'The show vote is now removed' },
        '404': { description: 'This show was not voted for' },
      },
      summary: 'Remove a show vote',
      tags: ['voted shows'],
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
    (c) => { throw new Error('Not implemented') },
  )
