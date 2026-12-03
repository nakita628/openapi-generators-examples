import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationHandler = new Hono()
  .get(
    '/organization',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/search',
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
    '/organization/search',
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
        name: z.string().meta({ description: 'Organization name' }).exactOptional(),
        government: z
          .stringbool()
          .meta({ description: 'Whether it should be a government' })
          .exactOptional(),
        intergovernmentalOrganization: z
          .stringbool()
          .meta({ description: 'Whether it should be an intergovernmental organization' })
          .exactOptional(),
        researchOrganization: z
          .stringbool()
          .meta({ description: 'Whether it should be a research organization' })
          .exactOptional(),
        sportOrganization: z
          .stringbool()
          .meta({ description: 'Whether it should be a sport organization' })
          .exactOptional(),
        medicalOrganization: z
          .stringbool()
          .meta({ description: 'Whether it should be a medical organization' })
          .exactOptional(),
        militaryOrganization: z
          .stringbool()
          .meta({ description: 'Whether it should be a military organization' })
          .exactOptional(),
        militaryUnit: z
          .stringbool()
          .meta({ description: 'Whether it should be a military unit' })
          .exactOptional(),
        governmentAgency: z
          .stringbool()
          .meta({ description: 'Whether it should be a government agency' })
          .exactOptional(),
        lawEnforcementAgency: z
          .stringbool()
          .meta({ description: 'Whether it should be a law enforcement agency' })
          .exactOptional(),
        prisonOrPenalColony: z
          .stringbool()
          .meta({ description: 'Whether it should be a prison or penal colony' })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether this organization should be from mirror universe' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this organization should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
