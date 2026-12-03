import { Elysia, t } from 'elysia'
import {
  PaginatorSchema,
  ActionSchema,
  FetchrequestSchema,
  FieldSchema,
  InitialCookieSchema,
  ParserequestSchema,
  SerprequestSchema,
} from '../../components/schemas'
import { SerpModel } from './model'

export const serp = new Elysia()
  .model({
    Paginator: PaginatorSchema,
    Action: ActionSchema,
    Fetchrequest: FetchrequestSchema,
    Field: FieldSchema,
    InitialCookie: InitialCookieSchema,
    Parserequest: ParserequestSchema,
    Serprequest: SerprequestSchema,
  })
  .post('/serp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Serprequest',
    response: { 200: SerpModel.serpResponse200, 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['serp'],
      summary: 'Collect search results from search engines',
      description:
        'To crawl search engine result pages, you can use `/serp` endpoint. SERP collection service extracts a list of organic results, news, images, and more.  Specify configuration parameters, such as country or languages, to customize output SERP data.\nThe following search engines are supported\n\n- google\n- google-image\n- google-news\n- google-shopping\n- bing\n- duckduckgo\n- baidu\n- yandex\n\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/serp](https://dataflowkit.com/serp)',
      operationId: 'serp',
    },
  })
