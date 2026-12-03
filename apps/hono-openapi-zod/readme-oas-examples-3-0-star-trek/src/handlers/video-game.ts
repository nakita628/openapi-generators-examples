import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  VideoGameBaseResponseSchema,
  VideoGameFullResponseSchema,
} from '../components'

export const videoGameHandler = new Hono()
  .get(
    '/videoGame',
    describeRoute({
      tags: ['VideoGame'],
      description: 'Retrival of a single video game',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(VideoGameFullResponseSchema) } },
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
    '/videoGame/search',
    describeRoute({
      tags: ['VideoGame'],
      description: 'Pagination over video games',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(VideoGameBaseResponseSchema) } },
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
    '/videoGame/search',
    describeRoute({
      tags: ['VideoGame'],
      description: 'Searching video games',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(VideoGameBaseResponseSchema) } },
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
        title: z.string().meta({ description: 'Video game title' }).exactOptional(),
        releaseDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the video game was first released' })
          .exactOptional(),
        releaseDateTo: z.iso
          .date()
          .meta({ description: 'Minimal date the video game was first released' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
