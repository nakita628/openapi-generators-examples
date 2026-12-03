import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, TitleBaseResponseSchema, TitleFullResponseSchema } from '../components'

export const titleHandler = new Hono()
  .get(
    '/title',
    describeRoute({
      tags: ['Title'],
      description: 'Retrival of a single title',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TitleFullResponseSchema) } },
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
    '/title/search',
    describeRoute({
      tags: ['Title'],
      description: 'Pagination over titles',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TitleBaseResponseSchema) } },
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
    '/title/search',
    describeRoute({
      tags: ['Title'],
      description: 'Searching titles',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TitleBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Title name' }).exactOptional(),
        militaryRank: z
          .stringbool()
          .meta({ description: 'Whether it should be a military rank' })
          .exactOptional(),
        fleetRank: z
          .stringbool()
          .meta({ description: 'Whether it should be a fleet rank' })
          .exactOptional(),
        religiousTitle: z
          .stringbool()
          .meta({ description: 'Whether it should be a religious title' })
          .exactOptional(),
        position: z
          .stringbool()
          .meta({ description: 'Whether it should be a position' })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether this title should be from mirror universe' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
