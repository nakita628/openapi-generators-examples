import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GroupSchema, LegacyErrorSchema, UserSchema, VideoSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      operationId: 'get_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': { schema: resolver(type(GroupSchema).array()) },
          },
          description: 'The groups were returned.',
        },
      },
      summary: 'Get all groups',
      tags: ['Groups\\Essentials'],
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
      operationId: 'create_group',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(GroupSchema) } },
          description: 'The group was created.',
        },
        '400': {
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
          description: "The authenticated user can't create groups.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create a group',
      tags: ['Groups\\Essentials'],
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
      operationId: 'get_group',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(GroupSchema) } },
          description: 'The group was returned.',
        },
      },
      summary: 'Get a specific group',
      tags: ['Groups\\Essentials'],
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
      operationId: 'delete_group',
      responses: {
        '204': { description: 'The group was deleted.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The authenticated user isn't the group owner.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a group',
      tags: ['Groups\\Essentials'],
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
      operationId: 'get_group_members',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(type(UserSchema).array()) },
          },
          description: 'The members were returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such group exists.',
        },
      },
      summary: 'Get all the members of a group',
      tags: ['Groups\\Users'],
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
      operationId: 'get_group_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
          description: 'The videos were returned.',
        },
        '304': {
          description:
            'No videos have been added to this group since the given `If-Modified-Since` header.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such group exists.',
        },
      },
      summary: 'Get all the videos in a group',
      tags: ['Groups\\Videos'],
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
      description: 'Check if a group has a video.',
      operationId: 'get_group_video',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
          description: 'The video was returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video or group exists.',
        },
      },
      summary: 'Get a specific video in a group',
      tags: ['Groups\\Videos'],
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
      operationId: 'add_video_to_group',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
          description: 'The video was added.',
        },
        '202': { description: 'The video is in pending status.' },
        '403': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description:
            "* The video is already in the group.\n* The user can't add videos to the group.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a video to a group',
      tags: ['Groups\\Videos'],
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
      operationId: 'delete_video_from_group',
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The authenticated user can't modify this group's videos.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a video from a group',
      tags: ['Groups\\Videos'],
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
