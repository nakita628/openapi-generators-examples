import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArticleSchema,
  EditionSchema,
  EditionImageSchema,
  FacebookPostSchema,
  HomeSchema,
  KeyValuePair2Schema,
  MinisterSchema,
  MinistrySchema,
  NewsletterSchema,
  PostSchema,
  ResourceLinkSchema,
  SectorSchema,
  ServiceSchema,
  SlideSchema,
  TagSchema,
  ThemeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    describeRoute({
      operationId: 'FacebookPosts_GetByUri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FacebookPostSchema) },
            'text/json': { schema: resolver(FacebookPostSchema) },
            'text/plain': { schema: resolver(FacebookPostSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a Facebook post based on a Uri',
      tags: ['FacebookPosts'],
    }),
    validator(
      'query',
      v.object({ uri: v.optional(v.string(), ''), 'api-version': v.optional(v.string(), '1.0') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Home',
    describeRoute({
      operationId: 'Home_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HomeSchema) },
            'text/json': { schema: resolver(HomeSchema) },
            'text/plain': { schema: resolver(HomeSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns the top level content for the home page',
      tags: ['Home'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    describeRoute({
      operationId: 'Ministries_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(MinistrySchema)) },
            'text/json': { schema: resolver(v.array(MinistrySchema)) },
            'text/plain': { schema: resolver(v.array(MinistrySchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all ministries',
      tags: ['Ministries'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    describeRoute({
      operationId: 'Ministries_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MinistrySchema) },
            'text/json': { schema: resolver(MinistrySchema) },
            'text/plain': { schema: resolver(MinistrySchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Ministry associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    describeRoute({
      operationId: 'Ministries_GetMinister',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MinisterSchema) },
            'text/json': { schema: resolver(MinisterSchema) },
            'text/plain': { schema: resolver(MinisterSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Minister associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    describeRoute({
      operationId: 'Newsletters_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(NewsletterSchema)) },
            'text/json': { schema: resolver(v.array(NewsletterSchema)) },
            'text/plain': { schema: resolver(v.array(NewsletterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all newsletters',
      tags: ['Newsletters'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    describeRoute({
      operationId: 'Newsletters_GetImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EditionImageSchema) },
            'text/json': { schema: resolver(EditionImageSchema) },
            'text/plain': { schema: resolver(EditionImageSchema) },
          },
          description: 'Success',
        },
      },
      summary:
        'Get the image object reference by of a Newsletter Edition associated with the image guid',
      tags: ['Newsletters'],
    }),
    validator('param', v.object({ guid: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    describeRoute({
      operationId: 'Newsletters_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NewsletterSchema) },
            'text/json': { schema: resolver(NewsletterSchema) },
            'text/plain': { schema: resolver(NewsletterSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a specific newsletter',
      tags: ['Newsletters'],
    }),
    validator('param', v.object({ newsletterKey: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    describeRoute({
      operationId: 'Newsletters_GetEdition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EditionSchema) },
            'text/json': { schema: resolver(EditionSchema) },
            'text/plain': { schema: resolver(EditionSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a specific edition of a newsletter',
      tags: ['Newsletters'],
    }),
    validator('param', v.object({ newsletterKey: v.string(), editionKey: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    describeRoute({
      operationId: 'Newsletters_GetArticle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ArticleSchema) },
            'text/json': { schema: resolver(ArticleSchema) },
            'text/plain': { schema: resolver(ArticleSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get an article belonging to a Newsletter edition',
      tags: ['Newsletters'],
    }),
    validator(
      'param',
      v.object({ newsletterKey: v.string(), editionKey: v.string(), articleKey: v.string() }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    describeRoute({
      operationId: 'Posts_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PostSchema)) },
            'text/json': { schema: resolver(v.array(PostSchema)) },
            'text/plain': { schema: resolver(v.array(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the posts associated with the keys in the list passed in.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      v.object({
        postKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    describeRoute({
      operationId: 'Posts_GetAllKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(KeyValuePair2Schema)) },
            'text/json': { schema: resolver(v.array(KeyValuePair2Schema)) },
            'text/plain': { schema: resolver(v.array(KeyValuePair2Schema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all keys for the specified index (newsroom or category)',
      tags: ['Posts'],
    }),
    validator('param', v.object({ indexKind: v.string(), indexKey: v.string() })),
    validator(
      'query',
      v.object({
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    describeRoute({
      operationId: 'Posts_GetKeyFromReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(KeyValuePair2Schema) },
            'text/json': { schema: resolver(KeyValuePair2Schema) },
            'text/plain': { schema: resolver(KeyValuePair2Schema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post key associated with the reference.',
      tags: ['Posts'],
    }),
    validator('param', v.object({ reference: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    describeRoute({
      operationId: 'Posts_GetLatest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PostSchema)) },
            'text/json': { schema: resolver(v.array(PostSchema)) },
            'text/plain': { schema: resolver(v.array(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the latest posts of postKind for the specified index (default or category)',
      tags: ['Posts'],
    }),
    validator('param', v.object({ indexKind: v.string(), indexKey: v.string() })),
    validator(
      'query',
      v.object({
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    describeRoute({
      operationId: 'Posts_GetLatestMediaUri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: 'Success',
        },
      },
      summary: 'Gets the latest Social Media post for the social media type passed in.',
      tags: ['Posts'],
    }),
    validator('param', v.object({ mediaType: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    describeRoute({
      operationId: 'Posts_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PostSchema) },
            'text/json': { schema: resolver(PostSchema) },
            'text/plain': { schema: resolver(PostSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post associated with the key',
      tags: ['Posts'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    describeRoute({
      operationId: 'ResourceLinks_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ResourceLinkSchema)) },
            'text/json': { schema: resolver(v.array(ResourceLinkSchema)) },
            'text/plain': { schema: resolver(v.array(ResourceLinkSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all resource links',
      tags: ['ResourceLinks'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    describeRoute({
      operationId: 'Sectors_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SectorSchema)) },
            'text/json': { schema: resolver(v.array(SectorSchema)) },
            'text/plain': { schema: resolver(v.array(SectorSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Sectors',
      tags: ['Sectors'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    describeRoute({
      operationId: 'Sectors_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SectorSchema) },
            'text/json': { schema: resolver(SectorSchema) },
            'text/plain': { schema: resolver(SectorSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the sector associated with the key',
      tags: ['Sectors'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    describeRoute({
      operationId: 'Services_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ServiceSchema)) },
            'text/json': { schema: resolver(v.array(ServiceSchema)) },
            'text/plain': { schema: resolver(v.array(ServiceSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Services',
      tags: ['Services'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    describeRoute({
      operationId: 'Services_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceSchema) },
            'text/json': { schema: resolver(ServiceSchema) },
            'text/plain': { schema: resolver(ServiceSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the service associated with the passed key',
      tags: ['Services'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    describeRoute({
      operationId: 'Slides_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SlideSchema)) },
            'text/json': { schema: resolver(v.array(SlideSchema)) },
            'text/plain': { schema: resolver(v.array(SlideSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Slides',
      tags: ['Slides'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    describeRoute({
      operationId: 'Slides_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SlideSchema) },
            'text/json': { schema: resolver(SlideSchema) },
            'text/plain': { schema: resolver(SlideSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the slide associated to the id',
      tags: ['Slides'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    describeRoute({
      operationId: 'Tags_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(TagSchema)) },
            'text/json': { schema: resolver(v.array(TagSchema)) },
            'text/plain': { schema: resolver(v.array(TagSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Tags',
      tags: ['Tags'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    describeRoute({
      operationId: 'Tags_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagSchema) },
            'text/json': { schema: resolver(TagSchema) },
            'text/plain': { schema: resolver(TagSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Tag associated with the key',
      tags: ['Tags'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    describeRoute({
      operationId: 'Themes_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ThemeSchema)) },
            'text/json': { schema: resolver(v.array(ThemeSchema)) },
            'text/plain': { schema: resolver(v.array(ThemeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Themes',
      tags: ['Themes'],
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    describeRoute({
      operationId: 'Themes_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ThemeSchema) },
            'text/json': { schema: resolver(ThemeSchema) },
            'text/plain': { schema: resolver(ThemeSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Theme associated with the key',
      tags: ['Themes'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
