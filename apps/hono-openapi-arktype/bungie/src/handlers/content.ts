import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ type: 'string' })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        locale: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ locale: 'string', tag: 'string', type: 'string' })),
    validator(
      'query',
      type({
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ locale: 'string' })),
    validator(
      'query',
      type({
        'ctype?': 'string',
        'currentpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'searchtext?': 'string',
        'source?': 'string',
        'tag?': 'string',
      }),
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
    validator('param', type({ locale: 'string', tag: 'string', type: 'string' })),
    validator(
      'query',
      type({
        'currentpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsperpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
    validator('param', type({ searchtext: 'string', size: 'string' })),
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
    validator('param', type({ pageToken: 'string' })),
    validator(
      'query',
      type({
        'categoryfilter?': 'string',
        'includebody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
