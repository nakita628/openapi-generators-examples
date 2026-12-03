import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BookBaseResponseSchema, BookFullResponseSchema, ErrorSchema } from '../components'

export const bookHandler = new Hono()
  .get(
    '/book',
    describeRoute({
      tags: ['Book'],
      description: 'Retrival of a single book',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookFullResponseSchema) } },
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
    '/book/search',
    describeRoute({
      tags: ['Book'],
      description: 'Pagination over books',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookBaseResponseSchema) } },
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
    '/book/search',
    describeRoute({
      tags: ['Book'],
      description: 'Searching books',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookBaseResponseSchema) } },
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
        title: z.string().meta({ description: 'Book title' }).exactOptional(),
        publishedYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year the book was published' })
          .exactOptional(),
        publishedYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year the book was published' })
          .exactOptional(),
        numberOfPagesFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal number of pages' })
          .exactOptional(),
        numberOfPagesTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal number of pages' })
          .exactOptional(),
        stardateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Starting stardate of book story' })
          .exactOptional(),
        stardateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Ending stardate of book story' })
          .exactOptional(),
        yearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year of book story' })
          .exactOptional(),
        yearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year of book story' })
          .exactOptional(),
        novel: z.stringbool().meta({ description: 'Whether it should be a novel' }).exactOptional(),
        referenceBook: z
          .stringbool()
          .meta({ description: 'Whether it should be a reference book' })
          .exactOptional(),
        biographyBook: z
          .stringbool()
          .meta({ description: 'Whether it should be a biography book' })
          .exactOptional(),
        rolePlayingBook: z
          .stringbool()
          .meta({ description: 'Whether it should be a role playing book' })
          .exactOptional(),
        eBook: z
          .stringbool()
          .meta({ description: 'Whether it should be an e-book' })
          .exactOptional(),
        anthology: z
          .stringbool()
          .meta({ description: 'Whether it should be an anthology' })
          .exactOptional(),
        novelization: z
          .stringbool()
          .meta({ description: 'Whether it should be novelization' })
          .exactOptional(),
        audiobook: z
          .stringbool()
          .meta({ description: 'Whether it should be an audiobook' })
          .exactOptional(),
        audiobookAbridged: z
          .stringbool()
          .meta({ description: 'Whether it should be an audiobook, abridged' })
          .exactOptional(),
        audiobookPublishedYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year the audiobook was published' })
          .exactOptional(),
        audiobookPublishedYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year the audiobook was published' })
          .exactOptional(),
        audiobookRunTimeFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal audiobook run time, in minutes' })
          .exactOptional(),
        audiobookRunTimeTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal audiobook run time, in minutes' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
