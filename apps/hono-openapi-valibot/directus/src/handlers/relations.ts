import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(RelationsSchema) }))),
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
              schema: resolver(v.partial(v.object({ data: RelationsSchema }))),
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
      v.partial(
        v.object({
          collection_many: v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
            v.metadata({ examples: ['articles'] }),
          ),
          collection_one: v.pipe(
            v.string(),
            v.description('Collection on the _one_ side of the relationship.'),
            v.metadata({ examples: ['authors'] }),
          ),
          field_many: v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
            v.metadata({ examples: ['author'] }),
          ),
          field_one: v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
          junction_field: v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: RelationsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
              schema: resolver(v.partial(v.object({ data: RelationsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          collection_many: v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
          ),
          collection_one: v.pipe(
            v.string(),
            v.description('Collection on the _one_ side of the relationship.'),
          ),
          field_many: v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
          ),
          field_one: v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
          junction_field: v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
