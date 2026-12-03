import { Elysia, t } from 'elysia'
import {
  PaginatorSchema,
  ActionSchema,
  FetchrequestSchema,
  FieldSchema,
  InitialCookieSchema,
  ParserequestSchema,
} from '../../components/schemas'
import { ParseModel } from './model'

export const parse = new Elysia()
  .model({
    Paginator: PaginatorSchema,
    Action: ActionSchema,
    Fetchrequest: FetchrequestSchema,
    Field: FieldSchema,
    InitialCookie: InitialCookieSchema,
    Parserequest: ParserequestSchema,
  })
  .post('/parse', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Parserequest',
    response: { 200: ParseModel.parseResponse200, 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['parse'],
      summary: 'Extract structured data from web pages',
      description:
        'Dataflow kit uses CSS selectors to find HTML elements in web pages for later data extraction.\n\nOpen [visual point-and-click toolkit](https://dataflowkit.com/dfk) and click desired elements on a page to specify extracting data. \n\n\n Then you can send generated payload to `/parse` endpoint. We crawl web pages and extract data like text, links, or images for you following the specified rules. \n\n\nExtracted data is returned in CSV, MS Excel, JSON, JSON(Lines) or XML format.\n',
      operationId: 'parse',
    },
  })
