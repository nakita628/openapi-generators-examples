import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  UpdateContactPropertyOptionsSchema,
  UpdateContactPropertyResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
} from '../components'

export const contactPropertiesHandler = new Hono()
  .get(
    '/contact-properties',
    describeRoute({
      operationId: 'contact-properties/list',
      tags: ['Contact Properties'],
      summary: 'Retrieve a list of contact properties',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListContactPropertiesResponseSuccessSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact-properties',
    describeRoute({
      operationId: 'contact-properties/create',
      tags: ['Contact Properties'],
      summary: 'Create a new contact property',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CreateContactPropertyResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', CreateContactPropertyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/get',
      tags: ['Contact Properties'],
      summary: 'Retrieve a single contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(GetContactPropertyResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/remove',
      tags: ['Contact Properties'],
      summary: 'Remove an existing contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RemoveContactPropertyResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/update',
      tags: ['Contact Properties'],
      summary: 'Update an existing contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(UpdateContactPropertyResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateContactPropertyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
