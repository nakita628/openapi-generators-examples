import { Elysia } from 'elysia'
import { TesServiceInfoSchema, TesServiceTypeSchema } from '../../components/schemas'
import { ServiceInfoModel } from './model'

export const serviceInfo = new Elysia()
  .model({ TesServiceInfo: TesServiceInfoSchema, TesServiceType: TesServiceTypeSchema })
  .get('/service-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TesServiceInfo' },
    detail: {
      tags: ['TaskService'],
      summary: 'GetServiceInfo',
      description:
        'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
      operationId: 'GetServiceInfo',
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    },
  })
