import { Elysia, t } from 'elysia'
import {
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
  ErrorSchema,
} from '../../components/schemas'
import { ServiceDiscoveryModel } from './model'

export const serviceDiscovery = new Elysia()
  .model({
    AwsFilters: AwsFiltersSchema,
    AwsRegion: AwsRegionSchema,
    AwsRegions: AwsRegionsSchema,
    Consul: ConsulSchema,
    Consuls: ConsulsSchema,
    Error: ErrorSchema,
  })
  .get('/service_discovery/aws', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AwsRegions', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Return an array of all configured AWS regions',
      description: 'Return all configured AWS regions.',
      operationId: 'getAWSRegions',
    },
  })
  .post('/service_discovery/aws', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AwsRegion',
    response: { 201: 'AwsRegion', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Add a new AWS region',
      description:
        'Add a new AWS region.\nCredentials are not required in case Dataplane API is running in an EC2 instance with proper IAM role attached.',
      operationId: 'createAWSRegion',
    },
  })
  .get('/service_discovery/aws/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.getAWSRegionParams,
    response: { 200: 'AwsRegion', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Return an AWS region',
      description: "Return one AWS Region configuration by it's id.",
      operationId: 'getAWSRegion',
    },
  })
  .put('/service_discovery/aws/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.replaceAWSRegionParams,
    body: 'AwsRegion',
    response: { 200: 'AwsRegion', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Replace an AWS region',
      description: 'Replace an AWS region configuration by its id.',
      operationId: 'replaceAWSRegion',
    },
  })
  .delete('/service_discovery/aws/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.deleteAWSRegionParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Delete an AWS region',
      description: "Delete an AWS region configuration by it's id.",
      operationId: 'deleteAWSRegion',
    },
  })
  .get('/service_discovery/consul', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Consuls', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Return an array of all configured Consul servers',
      description: 'Returns all configured Consul servers.',
      operationId: 'getConsuls',
    },
  })
  .post('/service_discovery/consul', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Consul',
    response: { 201: 'Consul', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Add a new Consul server',
      description: 'Adds a new Consul server.',
      operationId: 'createConsul',
    },
  })
  .get('/service_discovery/consul/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.getConsulParams,
    response: { 200: 'Consul', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Return one Consul server',
      description: "Returns one Consul server configuration by it's id.",
      operationId: 'getConsul',
    },
  })
  .put('/service_discovery/consul/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.replaceConsulParams,
    body: 'Consul',
    response: { 200: 'Consul', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Replace a Consul server',
      description: "Replaces a Consul server configuration by it's id.",
      operationId: 'replaceConsul',
    },
  })
  .delete('/service_discovery/consul/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceDiscoveryModel.deleteConsulParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ServiceDiscovery'],
      summary: 'Delete a Consul server',
      description: "Deletes a Consul server configuration by it's id.",
      operationId: 'deleteConsul',
    },
  })
