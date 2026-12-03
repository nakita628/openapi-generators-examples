import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  SpacecraftClassBaseResponseSchema,
  SpacecraftClassFullResponseSchema,
} from '../components'

export const spacecraftClassHandler = new Hono()
  .get(
    '/spacecraftClass',
    describeRoute({
      tags: ['SpacecraftClass'],
      description: 'Retrival of a single spacecraft class',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftClassFullResponseSchema) } },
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
    '/spacecraftClass/search',
    describeRoute({
      tags: ['SpacecraftClass'],
      description: 'Pagination over spacecraft classes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftClassBaseResponseSchema) } },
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
    '/spacecraftClass/search',
    describeRoute({
      tags: ['SpacecraftClass'],
      description: 'Searching spacecraft classes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftClassBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Spacecraft class name' }).exactOptional(),
        warpCapableSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a warp-capable spacecraft class' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this spacecraft class should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
