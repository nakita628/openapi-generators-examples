import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RelationsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const relationsHandler = new Hono()
  .get(
    '/relations',
    describeRoute({
      summary: 'List Relations',
      description: 'List the relations.',
      operationId: 'getRelations',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(RelationsSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relations',
    describeRoute({
      summary: 'Create a Relation',
      description: 'Create a new relation.',
      operationId: 'createRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RelationsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'json',
      z.object({
        collection_many: z
          .string()
          .meta({
            description: 'Collection that has the field that holds the foreign key.',
            examples: ['articles'],
          })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({
            description: 'Collection on the _one_ side of the relationship.',
            examples: ['authors'],
          })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
            examples: ['author'],
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    describeRoute({
      summary: 'Retrieve a Relation',
      description: 'Retrieve a single relation by unique identifier.',
      operationId: 'getRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RelationsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    describeRoute({
      summary: 'Delete a Relation',
      description: 'Delete an existing relation.',
      operationId: 'deleteRelation',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    describeRoute({
      summary: 'Update a Relation',
      description: 'Update an existing relation',
      operationId: 'updateRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RelationsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        collection_many: z
          .string()
          .meta({ description: 'Collection that has the field that holds the foreign key.' })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({ description: 'Collection on the _one_ side of the relationship.' })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
