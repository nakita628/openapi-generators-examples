import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, SpeciesBaseResponseSchema, SpeciesFullResponseSchema } from '../components'

export const speciesHandler = new Hono()
  .get(
    '/species',
    describeRoute({
      tags: ['Species'],
      description: 'Retrival of a single species',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpeciesFullResponseSchema) } },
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
    '/species/search',
    describeRoute({
      tags: ['Species'],
      description: 'Pagination over species',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpeciesBaseResponseSchema) } },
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
    '/species/search',
    describeRoute({
      tags: ['Species'],
      description: 'Searching species',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpeciesBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Species name' }).exactOptional(),
        extinctSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be an extinct species' })
          .exactOptional(),
        warpCapableSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a warp-capable species' })
          .exactOptional(),
        extraGalacticSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be an extra-galactic species' })
          .exactOptional(),
        humanoidSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a humanoid species' })
          .exactOptional(),
        reptilianSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a reptilian species' })
          .exactOptional(),
        nonCorporealSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a non-corporeal species' })
          .exactOptional(),
        shapeshiftingSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a shapeshifting species' })
          .exactOptional(),
        spaceborneSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a spaceborne species' })
          .exactOptional(),
        telepathicSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a telepathic species' })
          .exactOptional(),
        transDimensionalSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a trans-dimensional species' })
          .exactOptional(),
        unnamedSpecies: z
          .stringbool()
          .meta({ description: 'Whether it should be a unnamed species' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this species should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
