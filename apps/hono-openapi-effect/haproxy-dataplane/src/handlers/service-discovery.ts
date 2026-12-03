import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  DefaultErrorResponse,
  NotFoundResponse,
} from '../components'

export const serviceDiscoveryHandler = new Hono()
  .get(
    '/service_discovery/aws',
    describeRoute({
      description: 'Return all configured AWS regions.',
      operationId: 'getAWSRegions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AwsRegionsSchema)) },
          },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all configured AWS regions',
      tags: ['ServiceDiscovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_discovery/aws',
    describeRoute({
      description:
        'Add a new AWS region.\nCredentials are not required in case Dataplane API is running in an EC2 instance with proper IAM role attached.',
      operationId: 'createAWSRegion',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AwsRegionSchema)) },
          },
          description: 'Resource created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new AWS region',
      tags: ['ServiceDiscovery'],
    }),
    validator('json', Schema.toStandardSchemaV1(AwsRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_discovery/aws/:id',
    describeRoute({
      description: "Return one AWS Region configuration by it's id.",
      operationId: 'getAWSRegion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AwsRegionSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an AWS region',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/aws/:id',
    describeRoute({
      description: 'Replace an AWS region configuration by its id.',
      operationId: 'replaceAWSRegion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AwsRegionSchema)) },
          },
          description: 'Resource updated',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an AWS region',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AwsRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/aws/:id',
    describeRoute({
      description: "Delete an AWS region configuration by it's id.",
      operationId: 'deleteAWSRegion',
      responses: {
        '204': { description: 'Resource deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an AWS region',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_discovery/consul',
    describeRoute({
      description: 'Returns all configured Consul servers.',
      operationId: 'getConsuls',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsulsSchema)) },
          },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all configured Consul servers',
      tags: ['ServiceDiscovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_discovery/consul',
    describeRoute({
      description: 'Adds a new Consul server.',
      operationId: 'createConsul',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsulSchema)) },
          },
          description: 'Consul created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Consul server',
      tags: ['ServiceDiscovery'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConsulSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_discovery/consul/:id',
    describeRoute({
      description: "Returns one Consul server configuration by it's id.",
      operationId: 'getConsul',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsulSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Consul server',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/consul/:id',
    describeRoute({
      description: "Replaces a Consul server configuration by it's id.",
      operationId: 'replaceConsul',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsulSchema)) },
          },
          description: 'Consul server replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Consul server',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConsulSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/consul/:id',
    describeRoute({
      description: "Deletes a Consul server configuration by it's id.",
      operationId: 'deleteConsul',
      responses: {
        '204': { description: 'Consul server deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Consul server',
      tags: ['ServiceDiscovery'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
