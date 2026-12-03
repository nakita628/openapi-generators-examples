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
      description: 'This method gets all existing categories.',
      operationId: 'get_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(type(CategorySchema).array()),
            },
          },
          description: 'The categories were returned.',
        },
      },
      summary: 'Get all categories',
      tags: ['Categories\\Essentials'],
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
      operationId: 'get_category',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.category+json': { schema: resolver(CategorySchema) } },
          description: 'The category was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get a specific category',
      tags: ['Categories\\Essentials'],
    }),
    validator('param', type({ category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/channels',
    describeRoute({
      operationId: 'get_category_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(type(ChannelSchema).array()) },
          },
          description: 'The channels were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the channels in a category',
      tags: ['Categories\\Channels'],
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
      operationId: 'get_category_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': { schema: resolver(type(GroupSchema).array()) },
          },
          description: 'The groups were returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the groups in a category',
      tags: ['Categories\\Groups'],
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
      operationId: 'get_category_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the videos in a category',
      tags: ['Categories\\Videos'],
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
      operationId: 'check_category_for_video',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
          description: 'The video belongs to the category.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: "No such category exists, or the video doesn't belong to it.",
        },
      },
      summary: 'Check for a video in a category',
      tags: ['Categories\\Videos'],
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
