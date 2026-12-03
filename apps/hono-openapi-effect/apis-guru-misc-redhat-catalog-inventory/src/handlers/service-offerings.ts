import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOfferingsCollectionSchema)),
            },
          },
          description: 'ServiceOfferings collection',
        },
      },
      summary: 'List ServiceOfferings',
      tags: ['ServiceOffering'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOfferingSchema)),
            },
          },
          description: 'ServiceOffering info',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    describeRoute({
      description: 'Returns an array of inventories tags',
      operationId: 'appliedInventoriesTagsForServiceOffering',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
          description: 'Returns an array of inventories tags for the computing result',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AppliedInventoriesParametersServicePlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/order',
    describeRoute({
      description: 'Returns a Task id',
      operationId: 'orderServiceOffering',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ task_id: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Returns a task ID for the order',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Order an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderParametersServiceOfferingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceOfferingServiceInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema)),
            },
          },
          description: 'ServiceInstances collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInstances for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema)),
            },
          },
          description: 'ServiceOfferingNodes collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServicePlansCollectionSchema)),
            },
          },
          description: 'ServicePlans collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServicePlans for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
