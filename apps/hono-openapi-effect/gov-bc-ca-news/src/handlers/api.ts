import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FacebookPostSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(FacebookPostSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(FacebookPostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a Facebook post based on a Uri',
      tags: ['FacebookPosts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HomeSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(HomeSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(HomeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns the top level content for the home page',
      tags: ['Home'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MinistrySchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MinistrySchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MinistrySchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all ministries',
      tags: ['Ministries'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MinistrySchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MinistrySchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MinistrySchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Ministry associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MinisterSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MinisterSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MinisterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Minister associated with the ministry key',
      tags: ['Ministries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsletterSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsletterSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsletterSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all newsletters',
      tags: ['Newsletters'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EditionImageSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(EditionImageSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EditionImageSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Get the image object reference by of a Newsletter Edition associated with the image guid',
      tags: ['Newsletters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NewsletterSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(NewsletterSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(NewsletterSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a specific newsletter',
      tags: ['Newsletters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ newsletterKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EditionSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(EditionSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EditionSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a specific edition of a newsletter',
      tags: ['Newsletters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ newsletterKey: Schema.String, editionKey: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get an article belonging to a Newsletter edition',
      tags: ['Newsletters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsletterKey: Schema.String,
          editionKey: Schema.String,
          articleKey: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the posts associated with the keys in the list passed in.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKeys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KeyValuePair2Schema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KeyValuePair2Schema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KeyValuePair2Schema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all keys for the specified index (newsroom or category)',
      tags: ['Posts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeyValuePair2Schema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(KeyValuePair2Schema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(KeyValuePair2Schema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post key associated with the reference.',
      tags: ['Posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PostSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the latest posts of postKind for the specified index (default or category)',
      tags: ['Posts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Success',
        },
      },
      summary: 'Gets the latest Social Media post for the social media type passed in.',
      tags: ['Posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaType: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the post associated with the key',
      tags: ['Posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ResourceLinkSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ResourceLinkSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ResourceLinkSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all resource links',
      tags: ['ResourceLinks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SectorSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SectorSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SectorSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Sectors',
      tags: ['Sectors'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SectorSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SectorSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SectorSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the sector associated with the key',
      tags: ['Sectors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Services',
      tags: ['Services'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the service associated with the passed key',
      tags: ['Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SlideSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SlideSchema))) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SlideSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Slides',
      tags: ['Slides'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SlideSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SlideSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SlideSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the slide associated to the id',
      tags: ['Slides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Tags',
      tags: ['Tags'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Tag associated with the key',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ThemeSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ThemeSchema))) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ThemeSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all Themes',
      tags: ['Themes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get the Theme associated with the key',
      tags: ['Themes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
