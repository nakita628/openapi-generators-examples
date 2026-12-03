import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContentModelsContentTypeDescriptionResponse,
  ContentContentItemPublicContractResponse,
  SearchResultOfContentItemPublicContractResponse,
  IReadOnlyCollectionOfContentItemPublicContractResponse,
  ContentNewsArticleRssResponseResponse,
} from '../components'

export const contentHandler = new Hono()
  .get(
    '/Content/GetContentType/:type/',
    describeRoute({
      tags: ['Content'],
      description: 'Gets an object describing a particular variant of content.',
      operationId: 'Content.GetContentType',
      responses: { '200': ContentModelsContentTypeDescriptionResponse },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentById/:id/:locale/',
    describeRoute({
      tags: ['Content'],
      description: 'Returns a content item referenced by id',
      operationId: 'Content.GetContentById',
      responses: { '200': ContentContentItemPublicContractResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          locale: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          head: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentByTagAndType/:tag/:type/:locale/',
    describeRoute({
      tags: ['Content'],
      description: 'Returns the newest item that matches a given tag and Content Type.',
      operationId: 'Content.GetContentByTagAndType',
      responses: { '200': ContentContentItemPublicContractResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ locale: Schema.String, tag: Schema.String, type: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          head: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Search/:locale/',
    describeRoute({
      tags: ['Content'],
      description:
        'Gets content based on querystring information passed in. Provides basic search and text search capabilities.',
      operationId: 'Content.SearchContentWithText',
      responses: { '200': SearchResultOfContentItemPublicContractResponse },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ctype: Schema.optionalKey(Schema.String),
          currentpage: Schema.optionalKey(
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
          head: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          searchtext: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchContentByTagAndType/:tag/:type/:locale/',
    describeRoute({
      tags: ['Content'],
      description: 'Searches for Content Items that match the given Tag and Content Type.',
      operationId: 'Content.SearchContentByTagAndType',
      responses: { '200': SearchResultOfContentItemPublicContractResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ locale: Schema.String, tag: Schema.String, type: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.optionalKey(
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
          head: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          itemsperpage: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchHelpArticles/:searchtext/:size/',
    describeRoute({
      tags: ['Content'],
      description: 'Search for Help Articles.',
      operationId: 'Content.SearchHelpArticles',
      responses: { '200': IReadOnlyCollectionOfContentItemPublicContractResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ searchtext: Schema.String, size: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Rss/NewsArticles/:pageToken/',
    describeRoute({
      tags: ['Content'],
      description: 'Returns a JSON string response that is the RSS feed for news articles.',
      operationId: 'Content.RssNewsArticles',
      responses: { '200': ContentNewsArticleRssResponseResponse },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pageToken: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryfilter: Schema.optionalKey(Schema.String),
          includebody: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
