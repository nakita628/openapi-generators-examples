import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
  ErrorSchema,
} from '../components'

export const astronomicalObjectHandler = new Hono()
  .get(
    '/astronomicalObject',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectFullResponseSchema) },
          },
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
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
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
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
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
        name: z.string().meta({ description: 'Astronomical object name' }).exactOptional(),
        astronomicalObjectType: z
          .string()
          .meta({ description: 'Type of astronomical object' })
          .exactOptional(),
        locationUid: z
          .string()
          .meta({
            description: 'Unique ID of astronomical object containing objects being searched',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
