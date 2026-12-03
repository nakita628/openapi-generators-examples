import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateSquadDTOSchema, SquadSchema, UpdateSquadDTOSchema } from '../components'

export const squadHandler = new Hono()
  .get(
    '/squad',
    describeRoute({
      operationId: 'SquadController_findAll',
      summary: 'List Squads',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.array(SquadSchema)) } },
        },
      },
      tags: ['Squads'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        idAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    '/squad',
    describeRoute({
      operationId: 'SquadController_create',
      summary: 'Create Squad',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(SquadSchema) } },
        },
      },
      tags: ['Squads'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateSquadDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/squad/:id',
    describeRoute({
      operationId: 'SquadController_findOne',
      summary: 'Get Squad',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SquadSchema) } },
        },
      },
      tags: ['Squads'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/squad/:id',
    describeRoute({
      operationId: 'SquadController_remove',
      summary: 'Delete Squad',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SquadSchema) } },
        },
      },
      tags: ['Squads'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/squad/:id',
    describeRoute({
      operationId: 'SquadController_update',
      summary: 'Update Squad',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SquadSchema) } },
        },
      },
      tags: ['Squads'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateSquadDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
