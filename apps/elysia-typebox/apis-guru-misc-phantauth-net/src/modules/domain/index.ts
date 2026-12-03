import { Elysia } from 'elysia'
import { DomainModel } from './model'

export const domain = new Elysia().get('/domain/:domainname', ({ params }) => { throw new Error('Not implemented') }, {
  params: DomainModel.getDomainByDomainnameParams,
  response: { 200: DomainModel.getDomainByDomainnameResponse200 },
  detail: {
    tags: ['Domain'],
    summary: 'Get a Domain',
    description:
      "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
    operationId: 'getDomainByDomainname',
  },
})
