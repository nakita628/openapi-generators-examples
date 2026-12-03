import { Hono } from 'hono'
import {
  postServiceDependenciesAssociateHandler,
  getServiceDependenciesBusinessServicesIdHandler,
  postServiceDependenciesDisassociateHandler,
  getServiceDependenciesTechnicalServicesIdHandler,
} from '../routes'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    postServiceDependenciesAssociateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_dependencies/business_services/:id',
    getServiceDependenciesBusinessServicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_dependencies/disassociate',
    postServiceDependenciesDisassociateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_dependencies/technical_services/:id',
    getServiceDependenciesTechnicalServicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
