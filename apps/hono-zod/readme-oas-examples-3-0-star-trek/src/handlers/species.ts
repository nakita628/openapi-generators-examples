import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const speciesHandler = new Hono()
  .get(
    '/species',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/species/search',
    sValidator(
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
    sValidator(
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
    sValidator(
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
