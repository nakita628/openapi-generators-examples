import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const locationHandler = new Hono()
  .get(
    '/location',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/location/search',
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
    '/location/search',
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
        name: z.string().meta({ description: 'Location name' }).exactOptional(),
        earthlyLocation: z
          .stringbool()
          .meta({ description: 'Whether it should be an earthly location' })
          .exactOptional(),
        fictionalLocation: z
          .stringbool()
          .meta({ description: 'Whether it should be a fictional location' })
          .exactOptional(),
        religiousLocation: z
          .stringbool()
          .meta({ description: 'Whether it should be a religious location' })
          .exactOptional(),
        geographicalLocation: z
          .stringbool()
          .meta({ description: 'Whether it should be a geographical location' })
          .exactOptional(),
        bodyOfWater: z
          .stringbool()
          .meta({ description: 'Whether it should be a body of water' })
          .exactOptional(),
        country: z
          .stringbool()
          .meta({ description: 'Whether it should be a country' })
          .exactOptional(),
        subnationalEntity: z
          .stringbool()
          .meta({ description: 'Whether it should be a subnational entity' })
          .exactOptional(),
        settlement: z
          .stringbool()
          .meta({ description: 'Whether it should be a settlement' })
          .exactOptional(),
        usSettlement: z
          .stringbool()
          .meta({ description: 'Whether it should be a US settlement' })
          .exactOptional(),
        bajoranSettlement: z
          .stringbool()
          .meta({ description: 'Whether it should be a Bajoran settlement' })
          .exactOptional(),
        colony: z
          .stringbool()
          .meta({ description: 'Whether it should be a colony' })
          .exactOptional(),
        landform: z
          .stringbool()
          .meta({ description: 'Whether it should be a landform' })
          .exactOptional(),
        landmark: z
          .stringbool()
          .meta({ description: 'Whether it should be a landmark' })
          .exactOptional(),
        road: z.stringbool().meta({ description: 'Whether it should be a road' }).exactOptional(),
        structure: z
          .stringbool()
          .meta({ description: 'Whether it should be a structure' })
          .exactOptional(),
        shipyard: z
          .stringbool()
          .meta({ description: 'Whether it should be a shipyard' })
          .exactOptional(),
        buildingInterior: z
          .stringbool()
          .meta({ description: 'Whether it should be a building interior' })
          .exactOptional(),
        establishment: z
          .stringbool()
          .meta({ description: 'Whether it should be a establishment' })
          .exactOptional(),
        medicalEstablishment: z
          .stringbool()
          .meta({ description: 'Whether it should be a medical establishment' })
          .exactOptional(),
        ds9Establishment: z
          .stringbool()
          .meta({ description: 'Whether it should be a DS9 establishment' })
          .exactOptional(),
        school: z
          .stringbool()
          .meta({ description: 'Whether it should be a school' })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether this location should be from mirror universe' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this location should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
