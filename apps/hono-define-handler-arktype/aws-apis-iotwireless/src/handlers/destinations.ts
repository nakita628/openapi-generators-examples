import { Hono } from 'hono'
import {
  getDestinationsHandler,
  postDestinationsHandler,
  getDestinationsNameHandler,
  deleteDestinationsNameHandler,
  patchDestinationsNameHandler,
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
  .get(
    '/destinations/:Name',
    getDestinationsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/destinations/:Name',
    deleteDestinationsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/destinations/:Name',
    patchDestinationsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
