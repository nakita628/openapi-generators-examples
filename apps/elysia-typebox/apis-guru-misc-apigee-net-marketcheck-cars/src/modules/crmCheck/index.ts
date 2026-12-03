import { Elysia } from 'elysia'
import { CRMResponseSchema, ErrorSchema } from '../../components/schemas'
import { CrmCheckModel } from './model'

export const crmCheck = new Elysia()
  .model({ CRMResponse: CRMResponseSchema, Error: ErrorSchema })
  .get('/crm_check/car/:vin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmCheckModel.crmCheckParams,
    query: CrmCheckModel.crmCheckQuery,
    response: { 200: 'CRMResponse', default: 'Error' },
    detail: {
      tags: ['CRM Cleanse API'],
      summary: 'CRM check of a particular vin',
      description: 'Check whether particular vin has had a listing after stipulated date or not',
      operationId: 'crmCheck',
    },
  })
