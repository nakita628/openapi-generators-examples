import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    describeRoute({
      operationId: 'get_activity_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models',
      tags: ['cam'],
    }),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    describeRoute({
      operationId: 'get_instance_object',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['cam'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instances',
    describeRoute({
      operationId: 'get_model_instances',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all instances',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model',
    describeRoute({
      operationId: 'get_model_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of ALL models',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/contributors',
    describeRoute({
      operationId: 'get_model_contributors',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all contributors across all models',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/properties',
    describeRoute({
      operationId: 'get_model_properties',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all properties used across all models',
      tags: ['cam'],
    }),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    describeRoute({
      operationId: 'get_model_property_values',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list property-values for all models',
      tags: ['cam'],
    }),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    describeRoute({
      operationId: 'get_model_query',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models matching query',
      tags: ['cam'],
    }),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/:id',
    describeRoute({
      operationId: 'get_model_object',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns a complete model',
      tags: ['cam'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/physical_interaction',
    describeRoute({
      operationId: 'get_physical_interaction',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models',
      tags: ['cam'],
    }),
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
