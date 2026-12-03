import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  SoundtrackBaseResponseSchema,
  SoundtrackFullResponseSchema,
} from '../components'

export const soundtrackHandler = new Hono()
  .get(
    '/soundtrack',
    describeRoute({
      tags: ['Soundtrack'],
      description: 'Retrival of a single soundtrack',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SoundtrackFullResponseSchema) } },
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
    '/soundtrack/search',
    describeRoute({
      tags: ['Soundtrack'],
      description: 'Pagination over soundtracks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SoundtrackBaseResponseSchema) } },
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
    '/soundtrack/search',
    describeRoute({
      tags: ['Soundtrack'],
      description: 'Searching soundtracks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SoundtrackBaseResponseSchema) } },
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
        title: z.string().meta({ description: 'Soundtrack title' }).exactOptional(),
        releaseDateFrom: z.iso.date().meta({ description: 'Minimal release date' }).exactOptional(),
        releaseDateTo: z.iso.date().meta({ description: 'Maximal release date' }).exactOptional(),
        lengthFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal length, in seconds' })
          .exactOptional(),
        lengthTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal length, in seconds' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
