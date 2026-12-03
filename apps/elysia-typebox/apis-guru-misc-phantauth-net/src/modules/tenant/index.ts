import { Elysia } from 'elysia'
import { TenantModel } from './model'

export const tenant = new Elysia().get('/tenant/:tenantname', ({ params }) => { throw new Error('Not implemented') }, {
  params: TenantModel.getTenantByTenantnameParams,
  response: { 200: TenantModel.getTenantByTenantnameResponse200 },
  detail: {
    tags: ['Tenant'],
    summary: 'Get a Tenant',
    description:
      "This endpoint allows you to get the data of a given PhantAuth tenant. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nTenantname is the name of the full DNS domain of the tenant you get.\nIn the case of an official and shared tenant (phantauth.net and phantauth.cf DNS domains), the DNS domain can be omitted (e.g. *default* or *faker*).",
    operationId: 'getTenantByTenantname',
  },
})
