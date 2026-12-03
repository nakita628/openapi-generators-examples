import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CategorySchema,
  ChannelSchema,
  GroupSchema,
  LegacyErrorSchema,
  VideoSchema,
} from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      summary: 'Get all categories',
      description: 'This method gets all existing categories.',
      operationId: 'get_categories',
      tags: ['Categories\\Essentials'],
      responses: {
        '200': {
          description: 'The categories were returned.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(type(CategorySchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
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
        'sort?': "'last_video_featured_time' | 'name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      summary: 'Get a specific category',
      description: 'This method gets a single category.',
      operationId: 'get_category',
      tags: ['Categories\\Essentials'],
      responses: {
        '200': {
          description: 'The category was returned.',
          content: { 'application/vnd.vimeo.category+json': { schema: resolver(CategorySchema) } },
        },
        '404': {
          description: 'No such category exists.',
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator('param', type({ category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/channels',
    describeRoute({
      summary: 'Get all the channels in a category',
      description: 'This method gets all the channels that belong to a category.',
      operationId: 'get_category_channels',
      tags: ['Categories\\Channels'],
      responses: {
        '200': {
          description: 'The channels were returned.',
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(type(ChannelSchema).array()) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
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
        'sort?': "'alphabetical' | 'date' | 'followers' | 'videos'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/groups',
    describeRoute({
      summary: 'Get all the groups in a category',
      description: 'This method gets all the groups that belong to a category.',
      operationId: 'get_category_groups',
      tags: ['Categories\\Groups'],
      responses: {
        '200': {
          description: 'The groups were returned.',
          content: {
            'application/vnd.vimeo.group+json': { schema: resolver(type(GroupSchema).array()) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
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
        'sort?': "'alphabetical' | 'date' | 'members' | 'videos'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos',
    describeRoute({
      summary: 'Get all the videos in a category',
      description: 'This method gets all the videos that belong to a category.',
      operationId: 'get_category_videos',
      tags: ['Categories\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'conditional_featured' | 'embeddable'",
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
        'sort?':
          "'alphabetical' | 'comments' | 'date' | 'duration' | 'featured' | 'likes' | 'plays' | 'relevant'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos/:video_id',
    describeRoute({
      summary: 'Check for a video in a category',
      description:
        'This method gets a single video from a category. Use it to determine whether the video belongs to the category.',
      operationId: 'check_category_for_video',
      tags: ['Categories\\Videos'],
      responses: {
        '200': {
          description: 'The video belongs to the category.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
        },
        '404': {
          description: "No such category exists, or the video doesn't belong to it.",
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        category: 'string',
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
