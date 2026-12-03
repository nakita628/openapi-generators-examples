import { Hono } from 'hono'
import {
  getApiMessageMessageAnnunciatorCurrentHandler,
  getApiMessageMessageAnnunciatorDateHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    getApiMessageMessageAnnunciatorCurrentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    getApiMessageMessageAnnunciatorDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
