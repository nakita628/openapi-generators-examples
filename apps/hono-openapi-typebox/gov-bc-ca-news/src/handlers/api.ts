import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    describeRoute({
      operationId: 'FacebookPosts_GetByUri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FacebookPostSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(FacebookPostSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(FacebookPostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a Facebook post based on a Uri',
      tags: ['FacebookPosts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uri: Type.Optional(Type.String({ default: '' })),
          'api-version': Type.Optional(Type.String({ default: '1.0' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HomeSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(HomeSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(HomeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns the top level content for the home page',
      tags: ['Home'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    describeRoute({
      operationId: 'Ministries_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MinistrySchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(MinistrySchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(MinistrySchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all ministries',
      tags: ['Ministries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    describeRoute({
      operationId: 'Ministries_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MinistrySchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MinistrySchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MinistrySchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Ministry associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    describeRoute({
      operationId: 'Ministries_GetMinister',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MinisterSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MinisterSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MinisterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Minister associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    describeRoute({
      operationId: 'Newsletters_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NewsletterSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(NewsletterSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(NewsletterSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all newsletters',
      tags: ['Newsletters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    describeRoute({
      operationId: 'Newsletters_GetImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EditionImageSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(EditionImageSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(EditionImageSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Get the image object reference by of a Newsletter Edition associated with the image guid',
      tags: ['Newsletters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    describeRoute({
      operationId: 'Newsletters_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewsletterSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(NewsletterSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(NewsletterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a specific newsletter',
      tags: ['Newsletters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ newsletterKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    describeRoute({
      operationId: 'Newsletters_GetEdition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EditionSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(EditionSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(EditionSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a specific edition of a newsletter',
      tags: ['Newsletters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ newsletterKey: Type.String(), editionKey: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    describeRoute({
      operationId: 'Newsletters_GetArticle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArticleSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ArticleSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ArticleSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get an article belonging to a Newsletter edition',
      tags: ['Newsletters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          newsletterKey: Type.String(),
          editionKey: Type.String(),
          articleKey: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    describeRoute({
      operationId: 'Posts_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the posts associated with the keys in the list passed in.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          postKeys: Type.Optional(Type.Array(Type.String())),
          'api-version': Type.Optional(Type.String({ default: '1.0' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(KeyValuePair2Schema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(KeyValuePair2Schema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(KeyValuePair2Schema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all keys for the specified index (newsroom or category)',
      tags: ['Posts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ indexKind: Type.String(), indexKey: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          postKind: Type.Optional(Type.String({ default: '' })),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'api-version': Type.Optional(Type.String({ default: '1.0' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(KeyValuePair2Schema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(KeyValuePair2Schema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(KeyValuePair2Schema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post key associated with the reference.',
      tags: ['Posts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reference: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    describeRoute({
      operationId: 'Posts_GetLatest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(PostSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the latest posts of postKind for the specified index (default or category)',
      tags: ['Posts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ indexKind: Type.String(), indexKey: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          postKind: Type.Optional(Type.String({ default: '' })),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'api-version': Type.Optional(Type.String({ default: '1.0' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
      },
      summary: 'Gets the latest Social Media post for the social media type passed in.',
      tags: ['Posts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mediaType: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    describeRoute({
      operationId: 'Posts_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PostSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post associated with the key',
      tags: ['Posts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    describeRoute({
      operationId: 'ResourceLinks_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ResourceLinkSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ResourceLinkSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ResourceLinkSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all resource links',
      tags: ['ResourceLinks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    describeRoute({
      operationId: 'Sectors_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SectorSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(SectorSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(SectorSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Sectors',
      tags: ['Sectors'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    describeRoute({
      operationId: 'Sectors_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SectorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SectorSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SectorSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the sector associated with the key',
      tags: ['Sectors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    describeRoute({
      operationId: 'Services_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Services',
      tags: ['Services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    describeRoute({
      operationId: 'Services_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ServiceSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the service associated with the passed key',
      tags: ['Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    describeRoute({
      operationId: 'Slides_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SlideSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(SlideSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(SlideSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Slides',
      tags: ['Slides'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    describeRoute({
      operationId: 'Slides_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SlideSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SlideSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SlideSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the slide associated to the id',
      tags: ['Slides'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    describeRoute({
      operationId: 'Tags_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Tags',
      tags: ['Tags'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    describeRoute({
      operationId: 'Tags_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TagSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TagSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Tag associated with the key',
      tags: ['Tags'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    describeRoute({
      operationId: 'Themes_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ThemeSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ThemeSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ThemeSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Themes',
      tags: ['Themes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    describeRoute({
      operationId: 'Themes_GetOne',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ThemeSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ThemeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Theme associated with the key',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
