import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, SeriesBaseResponseSchema, SeriesFullResponseSchema } from '../components'

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      tags: ['Series'],
      description: 'Retrival of a single series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesFullResponseSchema) } },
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
    '/series/search',
    describeRoute({
      tags: ['Series'],
      description: 'Pagination over series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesBaseResponseSchema) } },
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
    '/series/search',
    describeRoute({
      tags: ['Series'],
      description: 'Searching series',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesBaseResponseSchema) } },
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
        title: z.string().meta({ description: 'Series title' }).exactOptional(),
        abbreviation: z.string().meta({ description: 'Series abbreviation' }).exactOptional(),
        productionStartYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal year the series production started' })
          .exactOptional(),
        productionStartYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal year the series production started' })
          .exactOptional(),
        productionEndYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal year the series production ended' })
          .exactOptional(),
        productionEndYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal year the series production ended' })
          .exactOptional(),
        originalRunStartDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the series originally ran from' })
          .exactOptional(),
        originalRunStartDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the series originally ran from' })
          .exactOptional(),
        originalRunEndDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the series originally ran to' })
          .exactOptional(),
        originalRunEndDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the series originally ran to' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
