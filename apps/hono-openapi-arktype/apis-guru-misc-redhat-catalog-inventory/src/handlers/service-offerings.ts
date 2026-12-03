import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AppliedInventoriesParametersServicePlanSchema,
  ErrorNotFoundSchema,
  OrderParametersServiceOfferingSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../components'

export const serviceOfferingsHandler = new Hono()
  .get(
    '/service_offerings',
    describeRoute({
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listServiceOfferings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceOfferingsCollectionSchema) } },
          description: 'ServiceOfferings collection',
        },
      },
      summary: 'List ServiceOfferings',
      tags: ['ServiceOffering'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id',
    describeRoute({
      description: 'Returns a ServiceOffering object',
      operationId: 'showServiceOffering',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceOfferingSchema) } },
          description: 'ServiceOffering info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    describeRoute({
      description: 'Returns an array of inventories tags',
      operationId: 'appliedInventoriesTagsForServiceOffering',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TagSchema).array()) } },
          description: 'Returns an array of inventories tags for the computing result',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', AppliedInventoriesParametersServicePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/order',
    describeRoute({
      description: 'Returns a Task id',
      operationId: 'orderServiceOffering',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'task_id?': 'string' })) } },
          description: 'Returns a task ID for the order',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Order an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', OrderParametersServiceOfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceOfferingServiceInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
          description: 'ServiceInstances collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInstances for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingServiceOfferingNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
          description: 'ServiceOfferingNodes collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_plans',
    describeRoute({
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listServiceOfferingServicePlans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
          description: 'ServicePlans collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServicePlans for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
