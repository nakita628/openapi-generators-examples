import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateContactPropertyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
