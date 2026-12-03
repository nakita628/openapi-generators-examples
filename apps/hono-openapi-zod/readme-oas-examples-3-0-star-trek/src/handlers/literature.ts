import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  LiteratureBaseResponseSchema,
  LiteratureFullResponseSchema,
} from '../components'

export const literatureHandler = new Hono()
  .get(
    '/literature',
    describeRoute({
      tags: ['Literature'],
      description: 'Retrival of a single literature',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LiteratureFullResponseSchema) } },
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
    '/literature/search',
    describeRoute({
      tags: ['Literature'],
      description: 'Pagination over literature',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LiteratureBaseResponseSchema) } },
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
    '/literature/search',
    describeRoute({
      tags: ['Literature'],
      description: 'Searching literature',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LiteratureBaseResponseSchema) } },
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
        title: z.string().meta({ description: 'Literature title' }).exactOptional(),
        earthlyOrigin: z
          .stringbool()
          .meta({ description: 'Whether it should be of earthly origin' })
          .exactOptional(),
        shakespeareanWork: z
          .stringbool()
          .meta({ description: 'Whether it should be a Shakespearean work' })
          .exactOptional(),
        report: z
          .stringbool()
          .meta({ description: 'Whether it should be a report' })
          .exactOptional(),
        scientificLiterature: z
          .stringbool()
          .meta({ description: 'Whether it should be a scientific literature' })
          .exactOptional(),
        technicalManual: z
          .stringbool()
          .meta({ description: 'Whether it should be a technical manual' })
          .exactOptional(),
        religiousLiterature: z
          .stringbool()
          .meta({ description: 'Whether it should be a religious literature' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
