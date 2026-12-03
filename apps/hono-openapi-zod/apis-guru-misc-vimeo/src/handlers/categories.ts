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
      description: 'This method gets all existing categories.',
      operationId: 'get_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(z.array(CategorySchema)) },
          },
          description: 'The categories were returned.',
        },
      },
      summary: 'Get all categories',
      tags: ['Categories\\Essentials'],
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
    validator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/channels',
    describeRoute({
      operationId: 'get_category_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(z.array(ChannelSchema)) },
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
      operationId: 'get_category_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': { schema: resolver(z.array(GroupSchema)) },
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
      operationId: 'get_category_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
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
          .meta({ examples: ['true'] })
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
