import { Hono } from 'hono'
import { getServiceInformationHandler } from '../routes'

export const serviceInformationHandler = new Hono().get(
  '/service_information',
  getServiceInformationHandler(async (c) => { throw new Error('Not implemented') }),
)
