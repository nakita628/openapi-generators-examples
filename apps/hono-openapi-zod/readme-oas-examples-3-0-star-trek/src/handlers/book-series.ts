import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BookSeriesBaseResponseSchema,
  BookSeriesFullResponseSchema,
  ErrorSchema,
} from '../components'

export const bookSeriesHandler = new Hono()
  .get(
    '/bookSeries',
    describeRoute({
      tags: ['BookSeries'],
      description: 'Retrival of a single book series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookSeriesFullResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookSeries/search',
    describeRoute({
      tags: ['BookSeries'],
      description: 'Pagination over book series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookSeriesBaseResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookSeries/search',
    describeRoute({
      tags: ['BookSeries'],
      description: 'Searching book series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookSeriesBaseResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        title: z.string().meta({ description: 'Book series title' }).exactOptional(),
        publishedYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year the book series was published' })
          .exactOptional(),
        publishedYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year the book series was published' })
          .exactOptional(),
        numberOfBooksFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal number of books' })
          .exactOptional(),
        numberOfBooksTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal number of books' })
          .exactOptional(),
        yearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year of book series stories' })
          .exactOptional(),
        yearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year of book series stories' })
          .exactOptional(),
        miniseries: z
          .stringbool()
          .meta({ description: 'Whether it should be a miniseries' })
          .exactOptional(),
        eBookSeries: z
          .stringbool()
          .meta({ description: 'Whether it should be an e-book series' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
