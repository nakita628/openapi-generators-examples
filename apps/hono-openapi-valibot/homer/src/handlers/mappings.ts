import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[profile]': v.string(),
          'filter[hepid]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[hep_alias]': v.string(),
        }),
      ),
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
    validator('param', v.object({ mappingId: v.string() })),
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
    validator('param', v.object({ mappingId: v.string() })),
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
    validator('param', v.object({ mappingId: v.string() })),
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
      v.object({
        hepid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        profile: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
