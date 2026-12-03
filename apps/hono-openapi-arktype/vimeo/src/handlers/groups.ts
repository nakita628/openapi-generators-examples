import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GroupSchema, LegacyErrorSchema, UserSchema, VideoSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      summary: 'Get all groups',
      description: 'This method returns all groups.',
      operationId: 'get_groups',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The groups were returned.',
          content: {
            'application/vnd.vimeo.group+json': { schema: resolver(type(GroupSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'featured'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      summary: 'Create a group',
      description: 'This method creates a new group.',
      operationId: 'create_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was created.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(GroupSchema) } },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '403': {
          description: "The authenticated user can't create groups.",
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['create'] }],
    }),
    validator(
      'json',
      type({
        'description?': type('string').describe('The description of the new group.'),
        name: type('string').describe('The name of the new group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      summary: 'Get a specific group',
      description: 'This method returns a specific group.',
      operationId: 'get_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was returned.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(GroupSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    describeRoute({
      summary: 'Delete a group',
      description: 'This method deletes a group.',
      operationId: 'delete_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '204': { description: 'The group was deleted.' },
        '403': {
          description: "The authenticated user isn't the group owner.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/users',
    describeRoute({
      summary: 'Get all the members of a group',
      description: 'This method returns all the users that belong to the specified group.',
      operationId: 'get_group_members',
      tags: ['Groups\\Users'],
      responses: {
        '200': {
          description: 'The members were returned.',
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(type(UserSchema).array()) },
          },
        },
        '404': {
          description: 'No such group exists.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'moderators'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos',
    describeRoute({
      summary: 'Get all the videos in a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'get_group_videos',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
        },
        '304': {
          description:
            'No videos have been added to this group since the given `If-Modified-Since` header.',
        },
        '404': {
          description: 'No such group exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'embeddable'",
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': 'string',
        'sort?': "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Get a specific video in a group',
      description:
        'This method returns a single video from a group. You can use this method to determine whether the video belongs to the group.',
      operationId: 'get_group_video',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The video was returned.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
        },
        '404': {
          description: 'No such video or group exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Add a video to a group',
      description: 'This method adds a video to the specified group.',
      operationId: 'add_video_to_group',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The video was added.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
        },
        '202': { description: 'The video is in pending status.' },
        '403': {
          description:
            "* The video is already in the group.\n* The authenticated user can't add videos to the group.",
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Remove a video from a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'delete_video_from_group',
      tags: ['Groups\\Videos'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          description: "The authenticated user can't modify this group's videos.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
