import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/vnd.vimeo.category+json': { schema: resolver(z.array(CategorySchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['last_video_featured_time', 'name']).exactOptional(),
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
    validator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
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
            'application/vnd.vimeo.channel+json': { schema: resolver(z.array(ChannelSchema)) },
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
    validator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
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
            'application/vnd.vimeo.group+json': { schema: resolver(z.array(GroupSchema)) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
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
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['conditional_featured', 'embeddable']).exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z
          .enum([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'featured',
            'likes',
            'plays',
            'relevant',
          ])
          .exactOptional(),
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
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [273576296] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
