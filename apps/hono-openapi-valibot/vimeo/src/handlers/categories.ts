import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/vnd.vimeo.category+json': { schema: resolver(v.array(CategorySchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist(['last_video_featured_time', 'name']),
        }),
      ),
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
    validator(
      'param',
      v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
    ),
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
            'application/vnd.vimeo.channel+json': { schema: resolver(v.array(ChannelSchema)) },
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
    validator(
      'param',
      v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'followers', 'videos']),
        }),
      ),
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
            'application/vnd.vimeo.group+json': { schema: resolver(v.array(GroupSchema)) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.group+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'members', 'videos']),
        }),
      ),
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
            'application/vnd.vimeo.video+json': { schema: resolver(v.array(VideoSchema)) },
          },
        },
        '404': {
          description: 'No such category exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.picklist(['conditional_featured', 'embeddable']),
          filter_embeddable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'featured',
            'likes',
            'plays',
            'relevant',
          ]),
        }),
      ),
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
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [273576296] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
