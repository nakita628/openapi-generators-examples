import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  SearchResultOfContentItemPublicContractSchema,
} from '../components'

export const contentHandler = new Hono()
  .get(
    '/Content/GetContentById/:id/:locale/',
    describeRoute({
      deprecated: false,
      description: 'Returns a content item referenced by id',
      operationId: 'Content.GetContentById',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ContentContentItemPublicContractSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), locale: z.string() })),
    validator('query', z.object({ head: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentByTagAndType/:tag/:type/:locale/',
    describeRoute({
      deprecated: false,
      description: 'Returns the newest item that matches a given tag and Content Type.',
      operationId: 'Content.GetContentByTagAndType',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ContentContentItemPublicContractSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ locale: z.string(), tag: z.string(), type: z.string() })),
    validator('query', z.object({ head: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentType/:type/',
    describeRoute({
      deprecated: false,
      description: 'Gets an object describing a particular variant of content.',
      operationId: 'Content.GetContentType',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ContentModelsContentTypeDescriptionSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Rss/NewsArticles/:pageToken/',
    describeRoute({
      deprecated: false,
      description: 'Returns a JSON string response that is the RSS feed for news articles.',
      operationId: 'Content.RssNewsArticles',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ContentNewsArticleRssResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ pageToken: z.string() })),
    validator(
      'query',
      z.object({
        categoryfilter: z.string().exactOptional(),
        includebody: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Search/:locale/',
    describeRoute({
      deprecated: false,
      description:
        'Gets content based on querystring information passed in. Provides basic search and text search capabilities.',
      operationId: 'Content.SearchContentWithText',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: SearchResultOfContentItemPublicContractSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ locale: z.string() })),
    validator(
      'query',
      z.object({
        ctype: z.string().exactOptional(),
        currentpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        head: z.stringbool().exactOptional(),
        searchtext: z.string().exactOptional(),
        source: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchContentByTagAndType/:tag/:type/:locale/',
    describeRoute({
      deprecated: false,
      description: 'Searches for Content Items that match the given Tag and Content Type.',
      operationId: 'Content.SearchContentByTagAndType',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: SearchResultOfContentItemPublicContractSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ locale: z.string(), tag: z.string(), type: z.string() })),
    validator(
      'query',
      z.object({
        currentpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        head: z.stringbool().exactOptional(),
        itemsperpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchHelpArticles/:searchtext/:size/',
    describeRoute({
      deprecated: false,
      description: 'Search for Help Articles.',
      operationId: 'Content.SearchHelpArticles',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.object({}).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Content'],
    }),
    validator('param', z.object({ searchtext: z.string(), size: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
