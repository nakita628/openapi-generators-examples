import { Hono } from 'hono'
import {
  getTelegrafsHandler,
  postTelegrafsHandler,
  getTelegrafsTelegrafIDHandler,
  putTelegrafsTelegrafIDHandler,
  deleteTelegrafsTelegrafIDHandler,
  getTelegrafsTelegrafIDLabelsHandler,
  postTelegrafsTelegrafIDLabelsHandler,
  deleteTelegrafsTelegrafIDLabelsLabelIDHandler,
  getTelegrafsTelegrafIDMembersHandler,
  postTelegrafsTelegrafIDMembersHandler,
  deleteTelegrafsTelegrafIDMembersUserIDHandler,
  getTelegrafsTelegrafIDOwnersHandler,
  postTelegrafsTelegrafIDOwnersHandler,
  deleteTelegrafsTelegrafIDOwnersUserIDHandler,
} from '../routes'

export const telegrafsHandler = new Hono()
  .get(
    '/telegrafs',
    getTelegrafsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telegrafs',
    postTelegrafsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telegrafs/:telegrafID',
    getTelegrafsTelegrafIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/telegrafs/:telegrafID',
    putTelegrafsTelegrafIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/telegrafs/:telegrafID',
    deleteTelegrafsTelegrafIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telegrafs/:telegrafID/labels',
    getTelegrafsTelegrafIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telegrafs/:telegrafID/labels',
    postTelegrafsTelegrafIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/telegrafs/:telegrafID/labels/:labelID',
    deleteTelegrafsTelegrafIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telegrafs/:telegrafID/members',
    getTelegrafsTelegrafIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telegrafs/:telegrafID/members',
    postTelegrafsTelegrafIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/telegrafs/:telegrafID/members/:userID',
    deleteTelegrafsTelegrafIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telegrafs/:telegrafID/owners',
    getTelegrafsTelegrafIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telegrafs/:telegrafID/owners',
    postTelegrafsTelegrafIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/telegrafs/:telegrafID/owners/:userID',
    deleteTelegrafsTelegrafIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
