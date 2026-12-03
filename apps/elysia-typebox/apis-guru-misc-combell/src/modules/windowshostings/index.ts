import { Elysia } from 'elysia'
import {
  ApplicationPoolSchema,
  SiteBindingSchema,
  WindowsHostingSchema,
  WindowsHostingDetailSchema,
  WindowsIpTypeSchema,
  WindowsSiteSchema,
} from '../../components/schemas'
import { WindowshostingsModel } from './model'

export const windowshostings = new Elysia()
  .model({
    ApplicationPool: ApplicationPoolSchema,
    SiteBinding: SiteBindingSchema,
    WindowsHosting: WindowsHostingSchema,
    WindowsHostingDetail: WindowsHostingDetailSchema,
    WindowsIpType: WindowsIpTypeSchema,
    WindowsSite: WindowsSiteSchema,
  })
  .get('/windowshostings', ({ query }) => { throw new Error('Not implemented') }, {
    query: WindowshostingsModel.GetWindowsHostingsQuery,
    response: { 200: WindowshostingsModel.GetWindowsHostingsResponse200 },
    detail: {
      tags: ['Windows hostings'],
      summary: 'Overview of windows hostings',
      operationId: 'GetWindowsHostings',
    },
  })
  .get('/windowshostings/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WindowshostingsModel.GetWindowsHostingParams,
    query: WindowshostingsModel.GetWindowsHostingQuery,
    response: { 200: 'WindowsHostingDetail' },
    detail: {
      tags: ['Windows hostings'],
      summary: 'Windows hosting detail',
      operationId: 'GetWindowsHosting',
    },
  })
