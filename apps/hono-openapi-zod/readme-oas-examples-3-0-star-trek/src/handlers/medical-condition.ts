import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
} from '../components'

export const medicalConditionHandler = new Hono()
  .get(
    '/medicalCondition',
    describeRoute({
      tags: ['MedicalCondition'],
      description: 'Retrival of a single medical condition',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MedicalConditionFullResponseSchema) } },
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
    '/medicalCondition/search',
    describeRoute({
      tags: ['MedicalCondition'],
      description: 'Pagination over medical conditions',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MedicalConditionBaseResponseSchema) } },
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
    '/medicalCondition/search',
    describeRoute({
      tags: ['MedicalCondition'],
      description: 'Searching medical conditions',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MedicalConditionBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Medical condition name' }).exactOptional(),
        psychologicalCondition: z
          .stringbool()
          .meta({ description: 'Whether it should be a psychological condition' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
