import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ type: v.string() })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        locale: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          head: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('param', v.object({ locale: v.string(), tag: v.string(), type: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          head: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('param', v.object({ locale: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ctype: v.string(),
          currentpage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          head: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          searchtext: v.string(),
          source: v.string(),
          tag: v.string(),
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
    validator('param', v.object({ locale: v.string(), tag: v.string(), type: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          currentpage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          head: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          itemsperpage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
    validator('param', v.object({ searchtext: v.string(), size: v.string() })),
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
    validator('param', v.object({ pageToken: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          categoryfilter: v.string(),
          includebody: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
