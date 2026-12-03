import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(RelationsSchema).array() })),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': RelationsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'json',
      type({
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': RelationsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': RelationsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
