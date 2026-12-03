import { Elysia } from 'elysia'
import { ServicesJsonModel } from './model'

export const servicesJson = new Elysia().get('/:provider/services.json', ({ params }) => { throw new Error('Not implemented') }, {
  params: ServicesJsonModel.getServicesParams,
  response: { 200: ServicesJsonModel.getServicesResponse200 },
  detail: {
    tags: ['APIs'],
    summary: 'List all serviceNames for a particular provider',
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
  },
})
