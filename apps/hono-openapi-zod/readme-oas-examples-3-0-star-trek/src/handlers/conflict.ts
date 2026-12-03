import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConflictBaseResponseSchema, ConflictFullResponseSchema, ErrorSchema } from '../components'

export const conflictHandler = new Hono()
  .get(
    '/conflict',
    describeRoute({
      tags: ['Conflict'],
      description: 'Retrival of a single conflict',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictFullResponseSchema) } },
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
    '/conflict/search',
    describeRoute({
      tags: ['Conflict'],
      description: 'Pagination over conflicts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictBaseResponseSchema) } },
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
    '/conflict/search',
    describeRoute({
      tags: ['Conflict'],
      description: 'Searching conflicts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Conflict name' }).exactOptional(),
        yearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year of the conflict' })
          .exactOptional(),
        yearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year of the conflict' })
          .exactOptional(),
        earthConflict: z
          .stringbool()
          .meta({ description: 'Whether it should be an Earth conflict' })
          .exactOptional(),
        federationWar: z
          .stringbool()
          .meta({
            description: 'Whether this conflict should be a part of war involving Federation',
          })
          .exactOptional(),
        klingonWar: z
          .stringbool()
          .meta({
            description: 'Whether this conflict should be a part of war involving the Klingons',
          })
          .exactOptional(),
        dominionWarBattle: z
          .stringbool()
          .meta({ description: 'Whether this conflict should be a Dominion war battle' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this conflict should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
