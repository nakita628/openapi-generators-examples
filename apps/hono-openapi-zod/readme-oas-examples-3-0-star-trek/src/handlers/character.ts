import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CharacterBaseResponseSchema,
  CharacterFullResponseSchema,
  ErrorSchema,
} from '../components'

export const characterHandler = new Hono()
  .get(
    '/character',
    describeRoute({
      tags: ['Character'],
      description: 'Retrival of a single character',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CharacterFullResponseSchema) } },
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
    '/character/search',
    describeRoute({
      tags: ['Character'],
      description: 'Pagination over characters',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CharacterBaseResponseSchema) } },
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
    '/character/search',
    describeRoute({
      tags: ['Character'],
      description: 'Searching characters',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CharacterBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Character name' }).exactOptional(),
        gender: z.string().meta({ description: 'Character gender' }).exactOptional(),
        deceased: z
          .stringbool()
          .meta({ description: 'Whether it should be a deceased character' })
          .exactOptional(),
        hologram: z
          .stringbool()
          .meta({ description: 'Whether it should be a hologram' })
          .exactOptional(),
        fictionalCharacter: z
          .stringbool()
          .meta({
            description: 'Whether it should be a fictional character (from universe point of view)',
          })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether it should be a mirror universe character' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether it should be a alternate reality character' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
