import { Elysia, t } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SerpDataSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SerpData: SerpDataSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/v1/crawl/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.CrawlParams,
    response: {
      200: V1Model.CrawlResponse200,
      404: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Crawl',
      description:
        'Perform Google Search\n\n Parameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a the html source of the results page',
      operationId: 'Crawl',
    },
  })
  .get('/v1/images/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.ImagesParams,
    response: { 200: V1Model.ImagesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Images',
      description:
        'Perform Google Image Search\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries.\n\nReturns\n-------\njson: a list of results with the link, description, and title for each result',
      operationId: 'Images',
    },
  })
  .get('/v1/news/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.NewsParams,
    response: {
      200: V1Model.NewsResponse200,
      404: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'News',
      description:
        'Perform Google News Search\n\n Parameters\n----------\nquery : the string query to perform search for Google news. A simple query for `president` will be `q=president`. An example of multiple keyword would be `q=news+about+presdient+trump`. News can also be filtered by country and language. For `US` news and in English the query will be `q=trump&ceid=US:en` for news in Great Britian the query will be `q=trump&ceid=GB:en`\n\nReturns\n-------\njson: {"feed": { "title" : "trump" ...} , "entites": [ {"title" : "Trump doubles down on divisive messaging in speech to honor Independence Day - CNN", "links": []} ...]}',
      operationId: 'News',
    },
  })
  .get('/v1/search/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.SearchParams,
    response: {
      200: V1Model.SearchResponse200,
      404: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Search',
      description:
        'Perform Google Search\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a list of results with the link, description, and title for each result',
      operationId: 'Search',
    },
  })
  .post('/v1/serp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SerpData',
    response: {
      200: V1Model.serpResponse200,
      404: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'SERP',
      description:
        'Perform Google Search and search for website in Search Engine Results Pages (SERP)\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formatting, it is recommended to set the query `&num=100`\n\nReturns\n-------\njson: a list of results with the query, website, searched_results, and position. json["position"] will be set to -1 if website is not found in results',
      operationId: 'serp',
    },
  })
