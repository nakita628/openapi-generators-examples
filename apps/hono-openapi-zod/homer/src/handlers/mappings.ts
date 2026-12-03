import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdResponseSchema,
  MappingSchemaSchema,
  MappingResponseSchema,
  MappingListResponseSchema,
  MappingFieldsResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'List mappings',
      operationId: 'mappingsList',
      responses: {
        '200': {
          description: 'Mappings',
          content: { 'application/json': { schema: resolver(MappingListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Create mapping (admin)',
      operationId: 'mappingsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping by ID',
      operationId: 'mappingsGet',
      responses: {
        '200': {
          description: 'Mapping',
          content: { 'application/json': { schema: resolver(MappingResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ mappingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Update mapping (admin)',
      operationId: 'mappingsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ mappingId: z.string() })),
    validator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Delete mapping (admin)',
      operationId: 'mappingsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ mappingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      operationId: 'mappingsFieldsList',
      responses: {
        '200': {
          description: 'Fields',
          content: { 'application/json': { schema: resolver(MappingFieldsResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        hepid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        profile: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
