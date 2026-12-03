import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  OccupationBaseResponseSchema,
  OccupationFullResponseSchema,
} from '../components'

export const occupationHandler = new Hono()
  .get(
    '/occupation',
    describeRoute({
      tags: ['Occupation'],
      description: 'Retrival of a single occupation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OccupationFullResponseSchema) } },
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
    '/occupation/search',
    describeRoute({
      tags: ['Occupation'],
      description: 'Pagination over occupations',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OccupationBaseResponseSchema) } },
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
    '/occupation/search',
    describeRoute({
      tags: ['Occupation'],
      description: 'Searching occupations',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OccupationBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Occupation name' }).exactOptional(),
        legalOccupation: z
          .stringbool()
          .meta({ description: 'Whether it should be a legal occupation' })
          .exactOptional(),
        medicalOccupation: z
          .stringbool()
          .meta({ description: 'Whether it should be a medical occupation' })
          .exactOptional(),
        scientificOccupation: z
          .stringbool()
          .meta({ description: 'Whether it should be a scientific occupation' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
