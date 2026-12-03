import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  HouseRequirementsSchema,
  HouseRequirement2Schema,
  MatchCommunications2Schema,
} from '../components'

export const houseRequirementHandler = new Hono()
  .get(
    '/house-requirement',
    describeRoute({
      operationId: 'getHouseRequirements',
      tags: ['house-requirement'],
      summary: 'Returns a list of House requirements.',
      description: 'Returns a list of House requirements.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(HouseRequirementsSchema) },
            'application/xml': { schema: resolver(HouseRequirementsSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/house-requirement/:requirementNumber',
    describeRoute({
      operationId: 'getHouseRequirementByNumber',
      tags: ['house-requirement'],
      summary: 'Returns detailed information for a specified House requirement.',
      description: 'Returns detailed information for a specified House requirement.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(HouseRequirement2Schema) },
            'application/xml': { schema: resolver(HouseRequirement2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        requirementNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ format: z.enum(['xml', 'json']).default('xml').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/house-requirement/:requirementNumber/matching-communications',
    describeRoute({
      operationId: 'getHouseRequirementMatchingCommunications',
      tags: ['house-requirement'],
      summary: 'Returns a list of matching communications to a House requirement.',
      description: 'Returns a list of matching communications to a House requirement.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MatchCommunications2Schema) },
            'application/xml': { schema: resolver(MatchCommunications2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        requirementNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
