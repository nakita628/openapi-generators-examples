import { Hono } from 'hono'
import {
  getDestinationsHandler,
  postDestinationsHandler,
  patchDestinationsHandler,
  getDestinationsArnHandler,
  deleteDestinationsArnHandler,
} from '../routes'

export const destinationsHandler = new Hono()
  .get(
    '/destinations',
    getDestinationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/destinations',
    postDestinationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/destinations',
    patchDestinationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/destinations/:arn',
    getDestinationsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/destinations/:arn',
    deleteDestinationsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
