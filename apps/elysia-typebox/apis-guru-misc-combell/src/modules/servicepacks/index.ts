import { Elysia } from 'elysia'
import { ServicepackSchema } from '../../components/schemas'
import { ServicepacksModel } from './model'

export const servicepacks = new Elysia()
  .model({ Servicepack: ServicepackSchema })
  .get('/servicepacks', () => { throw new Error('Not implemented') }, {
    response: { 200: ServicepacksModel.ServicepacksResponse200 },
    detail: {
      tags: ['Servicepacks'],
      summary: 'Overview of service packs',
      operationId: 'Servicepacks',
    },
  })
