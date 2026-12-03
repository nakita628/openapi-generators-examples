import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const userHandler = new Hono()
  .get(
    '/user/episodes',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MarkedEpisodeSchema)) } },
          description: 'An array of marked episodes',
        },
      },
      summary: 'List the marked episodes',
      tags: ['marked episodes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          show_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
          description: 'The marked episode',
        },
        '404': { description: 'This episode is not marked' },
      },
      summary: 'Check if an episode is marked',
      tags: ['marked episodes'],
    }),
    validator(
      'param',
      v.object({
        episode_id: v.pipe(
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
  .put(
    '/user/episodes/:episode_id',
    describeRoute({
      description: 'Set `marked_at` to `NULL` or leave it out to use the current time.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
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
      v.object({
        episode_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', MarkedEpisodeSchema),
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
      v.object({
        episode_id: v.pipe(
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
    '/user/follows/networks',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NetworkFollowSchema)) } },
          description: 'An array of followed networks',
        },
      },
      summary: 'List the followed networks',
      tags: ['followed networks'],
    }),
    validator('query', v.partial(v.object({ embed: v.literal('network') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/networks/:network_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkFollowSchema) } },
          description: 'The followed network',
        },
        '404': { description: 'this network is not followed' },
      },
      summary: 'Check if a network is followed',
      tags: ['followed networks'],
    }),
    validator(
      'param',
      v.object({
        network_id: v.pipe(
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
  .put(
    '/user/follows/networks/:network_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkFollowSchema) } },
          description: 'this network is now followed',
        },
        '404': { description: 'this network does not exist' },
      },
      summary: 'Follow a network',
      tags: ['followed networks'],
    }),
    validator(
      'param',
      v.object({
        network_id: v.pipe(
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
      v.object({
        network_id: v.pipe(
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
    '/user/follows/people',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PersonFollowSchema)) } },
          description: 'An array of followed people',
        },
      },
      summary: 'List the followed people',
      tags: ['followed people'],
    }),
    validator('query', v.partial(v.object({ embed: v.literal('person') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/people/:person_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonFollowSchema) } },
          description: 'The followed person',
        },
        '404': { description: 'this person is not followed' },
      },
      summary: 'Check if a person is followed',
      tags: ['followed people'],
    }),
    validator(
      'param',
      v.object({
        person_id: v.pipe(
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
  .put(
    '/user/follows/people/:person_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonFollowSchema) } },
          description: 'this person is now followed',
        },
        '404': { description: 'this person does not exist' },
      },
      summary: 'Follow a person',
      tags: ['followed people'],
    }),
    validator(
      'param',
      v.object({
        person_id: v.pipe(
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
      v.object({
        person_id: v.pipe(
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
    '/user/follows/shows',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ShowFollowSchema)) } },
          description: 'An array of followed shows',
        },
      },
      summary: 'List the followed shows',
      tags: ['followed shows'],
    }),
    validator('query', v.partial(v.object({ embed: v.literal('show') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShowFollowSchema) } },
          description: 'The followed show',
        },
        '404': { description: 'This show is not followed' },
      },
      summary: 'Check if a show is followed',
      tags: ['followed shows'],
    }),
    validator(
      'param',
      v.object({
        show_id: v.pipe(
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
  .put(
    '/user/follows/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShowFollowSchema) } },
          description: 'This show is now followed',
        },
        '404': { description: 'This show does not exist' },
      },
      summary: 'Follow a show',
      tags: ['followed shows'],
    }),
    validator(
      'param',
      v.object({
        show_id: v.pipe(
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
      v.object({
        show_id: v.pipe(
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
    '/user/follows/webchannels',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WebchannelFollowSchema)) } },
          description: 'An array of followed webchannels',
        },
      },
      summary: 'List the followed webchannels',
      tags: ['followed webchannels'],
    }),
    validator('query', v.partial(v.object({ embed: v.literal('webchannel') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/webchannels/:webchannel_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebchannelFollowSchema) } },
          description: 'The followed webchannel',
        },
        '404': { description: 'this webchannel is not followed' },
      },
      summary: 'Check if a webchannel is followed',
      tags: ['followed webchannels'],
    }),
    validator(
      'param',
      v.object({
        webchannel_id: v.pipe(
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
  .put(
    '/user/follows/webchannels/:webchannel_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebchannelFollowSchema) } },
          description: 'this webchannel is now followed',
        },
        '404': { description: 'this webchannel does not exist' },
      },
      summary: 'Follow a webchannel',
      tags: ['followed webchannels'],
    }),
    validator(
      'param',
      v.object({
        webchannel_id: v.pipe(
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
      v.object({
        webchannel_id: v.pipe(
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
    '/user/tags',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TagSchema)) } },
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
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The newly created tag',
        },
        '422': { description: 'invalid input data' },
      },
      summary: 'Create a new tag',
      tags: ['tagged shows'],
    }),
    validator('json', TagSchema),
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
      v.object({
        tag_id: v.pipe(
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
  .patch(
    '/user/tags/:tag_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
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
      v.object({
        tag_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/tags/:tag_id/shows',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TagInstanceSchema)) } },
          description: 'A list of tagged shows',
        },
        '404': { description: 'The tag does not exist' },
      },
      summary: 'List all shows under this tag',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      v.object({
        tag_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ embed: v.literal('show') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/tags/:tag_id/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagInstanceSchema) } },
          description: 'The show was tagged',
        },
        '404': { description: 'The show or tag does not exist' },
      },
      summary: 'Tag a show',
      tags: ['tagged shows'],
    }),
    validator(
      'param',
      v.object({
        tag_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        show_id: v.pipe(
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
      v.object({
        tag_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        show_id: v.pipe(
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
    '/user/votes/episodes',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EpisodeVoteSchema)) } },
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
          content: { 'application/json': { schema: resolver(EpisodeVoteSchema) } },
          description: 'The episode vote',
        },
        '404': { description: 'This episode is not voted for' },
      },
      summary: 'Check if an episode is voted for',
      tags: ['voted episodes'],
    }),
    validator(
      'param',
      v.object({
        episode_id: v.pipe(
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
  .put(
    '/user/votes/episodes/:episode_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EpisodeVoteSchema) } },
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
      v.object({
        episode_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EpisodeVoteSchema),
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
      v.object({
        episode_id: v.pipe(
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
    '/user/votes/shows',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ShowVoteSchema)) } },
          description: 'An array of show votes',
        },
      },
      summary: 'List the shows voted for',
      tags: ['voted shows'],
    }),
    validator('query', v.partial(v.object({ embed: v.literal('show') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/shows/:show_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShowVoteSchema) } },
          description: 'The show vote',
        },
        '404': { description: 'This show is not voted for' },
      },
      summary: 'Check if a show is voted for',
      tags: ['voted shows'],
    }),
    validator(
      'param',
      v.object({
        show_id: v.pipe(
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
  .put(
    '/user/votes/shows/:show_id',
    describeRoute({
      description: 'Set `voted_at` to `NULL` or leave it out to use the current time.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShowVoteSchema) } },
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
      v.object({
        show_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ShowVoteSchema),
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
      v.object({
        show_id: v.pipe(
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
