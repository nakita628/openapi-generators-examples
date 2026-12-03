import { Elysia } from 'elysia'
import { ErrorSchema, ServiceSchema } from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({ Error: ErrorSchema, Service: ServiceSchema })
  .get('/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getServicesQuery,
    response: { 200: ServicesModel.getServicesResponse200, default: 'Error' },
    detail: { tags: ['service'], summary: 'List add-on services', operationId: 'getServices' },
  })
  .get('/services/:addonName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.showServiceParams,
    response: { 200: 'Service', default: 'Error' },
    detail: { tags: ['service'], summary: 'Get an add-on service', operationId: 'showService' },
  })
  .get('/services/:addonName/manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.showServiceManifestParams,
    response: { 201: ServicesModel.showServiceManifestResponse201, default: 'Error' },
    detail: {
      tags: ['service'],
      summary: "Get an add-on service's manifest",
      operationId: 'showServiceManifest',
    },
  })
