import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
  ResourcecontrolsResourceControlUpdatePayloadSchema,
} from '../components'

export const resourceControlsHandler = new Hono()
  .post(
    '/resource_controls',
    describeRoute({
      description:
        'Create a new resource control to restrict access to a Docker resource.\n**Access policy**: administrator',
      operationId: 'ResourceControlCreate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerResourceControlSchema) } },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'A resource control is already associated to this resource' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new resource control',
      tags: ['resource_controls'],
    }),
    validator('json', ResourcecontrolsResourceControlCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resource_controls/:id',
    describeRoute({
      description: 'Update a resource control\n**Access policy**: authenticated',
      operationId: 'ResourceControlUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerResourceControlSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Resource control not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a resource control',
      tags: ['resource_controls'],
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
    validator('json', ResourcecontrolsResourceControlUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resource_controls/:id',
    describeRoute({
      description: 'Remove a resource control.\n**Access policy**: administrator',
      operationId: 'ResourceControlDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Resource control not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a resource control',
      tags: ['resource_controls'],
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
