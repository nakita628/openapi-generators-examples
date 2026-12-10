import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferings',
      operationId: 'listServiceOfferings',
      description: 'Returns an array of ServiceOffering objects',
      responses: {
        '200': {
          description: 'ServiceOfferings collection',
          content: { 'application/json': { schema: resolver(ServiceOfferingsCollectionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'Show an existing ServiceOffering',
      operationId: 'showServiceOffering',
      description: 'Returns a ServiceOffering object',
      responses: {
        '200': {
          description: 'ServiceOffering info',
          content: { 'application/json': { schema: resolver(ServiceOfferingSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      operationId: 'appliedInventoriesTagsForServiceOffering',
      description: 'Returns an array of inventories tags',
      responses: {
        '200': {
          description: 'Returns an array of inventories tags for the computing result',
          content: { 'application/json': { schema: resolver(v.array(TagSchema)) } },
        },
        '400': { description: 'BadRequest' },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator('json', AppliedInventoriesParametersServicePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/order',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'Order an existing ServiceOffering',
      operationId: 'orderServiceOffering',
      description: 'Returns a Task id',
      responses: {
        '200': {
          description: 'Returns a task ID for the order',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ task_id: v.string() }))) },
          },
        },
        '400': { description: 'BadRequest' },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator('json', OrderParametersServiceOfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_instances',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'List ServiceInstances for ServiceOffering',
      operationId: 'listServiceOfferingServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      responses: {
        '200': {
          description: 'ServiceInstances collection',
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_offering_nodes',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      operationId: 'listServiceOfferingServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      responses: {
        '200': {
          description: 'ServiceOfferingNodes collection',
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_plans',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'List ServicePlans for ServiceOffering',
      operationId: 'listServiceOfferingServicePlans',
      description: 'Returns an array of ServicePlan objects',
      responses: {
        '200': {
          description: 'ServicePlans collection',
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
