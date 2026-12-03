import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        uri: z.string().default('').exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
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
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    describeRoute({
      operationId: 'Ministries_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(MinistrySchema)) },
            'text/json': { schema: resolver(z.array(MinistrySchema)) },
            'text/plain': { schema: resolver(z.array(MinistrySchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all ministries',
      tags: ['Ministries'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    describeRoute({
      operationId: 'Newsletters_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NewsletterSchema)) },
            'text/json': { schema: resolver(z.array(NewsletterSchema)) },
            'text/plain': { schema: resolver(z.array(NewsletterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all newsletters',
      tags: ['Newsletters'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ guid: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ newsletterKey: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ newsletterKey: z.string(), editionKey: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
      z.object({ newsletterKey: z.string(), editionKey: z.string(), articleKey: z.string() }),
    ),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    describeRoute({
      operationId: 'Posts_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PostSchema)) },
            'text/json': { schema: resolver(z.array(PostSchema)) },
            'text/plain': { schema: resolver(z.array(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the posts associated with the keys in the list passed in.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      z.object({
        postKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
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
            'application/json': { schema: resolver(z.array(KeyValuePair2Schema)) },
            'text/json': { schema: resolver(z.array(KeyValuePair2Schema)) },
            'text/plain': { schema: resolver(z.array(KeyValuePair2Schema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all keys for the specified index (newsroom or category)',
      tags: ['Posts'],
    }),
    validator('param', z.object({ indexKind: z.string(), indexKey: z.string() })),
    validator(
      'query',
      z.object({
        postKind: z.string().default('').exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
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
    validator('param', z.object({ reference: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    describeRoute({
      operationId: 'Posts_GetLatest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PostSchema)) },
            'text/json': { schema: resolver(z.array(PostSchema)) },
            'text/plain': { schema: resolver(z.array(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the latest posts of postKind for the specified index (default or category)',
      tags: ['Posts'],
    }),
    validator('param', z.object({ indexKind: z.string(), indexKey: z.string() })),
    validator(
      'query',
      z.object({
        postKind: z.string().default('').exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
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
            'application/json': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/plain': { schema: resolver(z.string()) },
          },
          description: 'Success',
        },
      },
      summary: 'Gets the latest Social Media post for the social media type passed in.',
      tags: ['Posts'],
    }),
    validator('param', z.object({ mediaType: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    describeRoute({
      operationId: 'ResourceLinks_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ResourceLinkSchema)) },
            'text/json': { schema: resolver(z.array(ResourceLinkSchema)) },
            'text/plain': { schema: resolver(z.array(ResourceLinkSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all resource links',
      tags: ['ResourceLinks'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    describeRoute({
      operationId: 'Sectors_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SectorSchema)) },
            'text/json': { schema: resolver(z.array(SectorSchema)) },
            'text/plain': { schema: resolver(z.array(SectorSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Sectors',
      tags: ['Sectors'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    describeRoute({
      operationId: 'Services_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ServiceSchema)) },
            'text/json': { schema: resolver(z.array(ServiceSchema)) },
            'text/plain': { schema: resolver(z.array(ServiceSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Services',
      tags: ['Services'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    describeRoute({
      operationId: 'Slides_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SlideSchema)) },
            'text/json': { schema: resolver(z.array(SlideSchema)) },
            'text/plain': { schema: resolver(z.array(SlideSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Slides',
      tags: ['Slides'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    describeRoute({
      operationId: 'Tags_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagSchema)) },
            'text/json': { schema: resolver(z.array(TagSchema)) },
            'text/plain': { schema: resolver(z.array(TagSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Tags',
      tags: ['Tags'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    describeRoute({
      operationId: 'Themes_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ThemeSchema)) },
            'text/json': { schema: resolver(z.array(ThemeSchema)) },
            'text/plain': { schema: resolver(z.array(ThemeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Themes',
      tags: ['Themes'],
    }),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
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
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
