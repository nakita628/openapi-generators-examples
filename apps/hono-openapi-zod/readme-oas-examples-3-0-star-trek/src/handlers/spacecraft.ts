import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  SpacecraftBaseResponseSchema,
  SpacecraftFullResponseSchema,
} from '../components'

export const spacecraftHandler = new Hono()
  .get(
    '/spacecraft',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Retrival of a single spacecraft',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftFullResponseSchema) } },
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
    '/spacecraft/search',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Pagination over spacecrafts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftBaseResponseSchema) } },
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
    '/spacecraft/search',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Searching spacecrafts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftBaseResponseSchema) } },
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
      z.object({ name: z.string().meta({ description: 'Spacecraft name' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
