import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  AppSchema,
  EndpointGetAppsSchema,
  EndpointGetAppsIDSchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    App: AppSchema,
    EndpointGetApps: EndpointGetAppsSchema,
    EndpointGetAppsID: EndpointGetAppsIDSchema,
  })
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.getAppsQuery,
    response: { 200: 'EndpointGetApps' },
    detail: {
      tags: ['apps'],
      description: 'Fetch all Daniapps that are currently in production mode.',
      operationId: 'getApps',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/apps/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByIDParams,
    response: { 200: 'EndpointGetAppsID' },
    detail: {
      tags: ['apps'],
      description: 'Fetch an array of Daniapps that are currently in production mode.',
      operationId: 'getAppsByID',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
