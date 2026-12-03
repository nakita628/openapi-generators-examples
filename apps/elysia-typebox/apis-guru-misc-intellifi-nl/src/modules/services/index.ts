import { Elysia } from 'elysia'
import {
  BootCountSchema,
  ConfigSchema,
  ConfigRequestSchema,
  IdReadOnlySchema,
  NameSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RestartRequestSchema,
  ServiceSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  VersionSchema,
} from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({
    BootCount: BootCountSchema,
    Config: ConfigSchema,
    ConfigRequest: ConfigRequestSchema,
    IdReadOnly: IdReadOnlySchema,
    Name: NameSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    RestartRequest: RestartRequestSchema,
    Service: ServiceSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
    Version: VersionSchema,
  })
  .get('/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getServicesQuery,
    response: { 200: ServicesModel.getServicesResponse200 },
    detail: { tags: ['services'], summary: 'Get all services', operationId: 'getServices' },
  })
  .get('/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceByIdParams,
    response: { 200: 'Service' },
    detail: { tags: ['services'], summary: 'Get service', operationId: 'getServiceById' },
  })
  .put('/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceParams,
    body: 'Service',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['services'],
      summary: 'Update existing service',
      operationId: 'updateService',
    },
  })
