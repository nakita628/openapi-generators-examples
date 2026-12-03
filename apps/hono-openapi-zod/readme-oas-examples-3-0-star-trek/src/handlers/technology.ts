import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  TechnologyBaseResponseSchema,
  TechnologyFullResponseSchema,
} from '../components'

export const technologyHandler = new Hono()
  .get(
    '/technology',
    describeRoute({
      tags: ['Technology'],
      description: 'Retrival of a single technology',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TechnologyFullResponseSchema) } },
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
    '/technology/search',
    describeRoute({
      tags: ['Technology'],
      description: 'Pagination over technology',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TechnologyBaseResponseSchema) } },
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
    '/technology/search',
    describeRoute({
      tags: ['Technology'],
      description: 'Searching technology',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TechnologyBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Technology name' }).exactOptional(),
        borgTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a Borg technology' })
          .exactOptional(),
        borgComponent: z
          .stringbool()
          .meta({ description: 'Whether it should be a Borg component' })
          .exactOptional(),
        communicationsTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a communications technology' })
          .exactOptional(),
        computerTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a computer technology' })
          .exactOptional(),
        computerProgramming: z
          .stringbool()
          .meta({
            description: 'Whether it should be a technology related to computer programming',
          })
          .exactOptional(),
        subroutine: z
          .stringbool()
          .meta({ description: 'Whether it should be a subroutine' })
          .exactOptional(),
        database: z
          .stringbool()
          .meta({ description: 'Whether it should be a database' })
          .exactOptional(),
        energyTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a energy technology' })
          .exactOptional(),
        fictionalTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a fictional technology' })
          .exactOptional(),
        holographicTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a holographic technology' })
          .exactOptional(),
        identificationTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a identification technology' })
          .exactOptional(),
        lifeSupportTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a life support technology' })
          .exactOptional(),
        sensorTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a sensor technology' })
          .exactOptional(),
        shieldTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a shield technology' })
          .exactOptional(),
        tool: z.stringbool().meta({ description: 'Whether it should be a tool' }).exactOptional(),
        culinaryTool: z
          .stringbool()
          .meta({ description: 'Whether it should be a culinary tool' })
          .exactOptional(),
        engineeringTool: z
          .stringbool()
          .meta({ description: 'Whether it should be a engineering tool' })
          .exactOptional(),
        householdTool: z
          .stringbool()
          .meta({ description: 'Whether it should be a household tool' })
          .exactOptional(),
        medicalEquipment: z
          .stringbool()
          .meta({ description: 'Whether it should be a medical equipment' })
          .exactOptional(),
        transporterTechnology: z
          .stringbool()
          .meta({ description: "Whether it's a transporter technology" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
