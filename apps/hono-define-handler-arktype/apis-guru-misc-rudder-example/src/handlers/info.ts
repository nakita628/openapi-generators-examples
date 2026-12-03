import { Hono } from 'hono'
import {
  getInfoHandler,
  getInfoDetailsEndpointNameHandler,
  getInfoSectionIdHandler,
} from '../routes'

export const infoHandler = new Hono()
  .get(
    '/info',
    getInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/details/:endpointName',
    getInfoDetailsEndpointNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/:sectionId',
    getInfoSectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
