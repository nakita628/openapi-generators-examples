import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateScorecardDTOSchema,
  ScorecardSchema,
  ScorecardPaginatedResponseSchema,
  UpdateScorecardDTOSchema,
} from '../components'

export const observabilityHandler = new Hono()
  .get(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_get',
      summary: 'Get Scorecard',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ScorecardSchema) } },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_remove',
      summary: 'Delete Scorecard',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ScorecardSchema) } },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/observability/scorecard/:id',
    describeRoute({
      operationId: 'ScorecardController_update',
      summary: 'Update Scorecard',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ScorecardSchema) } },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateScorecardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/observability/scorecard',
    describeRoute({
      operationId: 'ScorecardController_getPaginated',
      summary: 'List Scorecards',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ScorecardPaginatedResponseSchema) } },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/observability/scorecard',
    describeRoute({
      operationId: 'ScorecardController_create',
      summary: 'Create Scorecard',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ScorecardSchema) } },
        },
      },
      tags: ['Observability/Scorecard'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateScorecardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
