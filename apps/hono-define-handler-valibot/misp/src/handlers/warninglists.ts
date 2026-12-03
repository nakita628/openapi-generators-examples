import { Hono } from 'hono'
import {
  getWarninglistsHandler,
  postWarninglistsHandler,
  postWarninglistsToggleEnableHandler,
  getWarninglistsViewWarninglistIdHandler,
  postWarninglistsCheckValueHandler,
  postWarninglistsUpdateHandler,
} from '../routes'

export const warninglistsHandler = new Hono()
  .get(
    '/warninglists',
    getWarninglistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/warninglists',
    postWarninglistsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/warninglists/toggleEnable',
    postWarninglistsToggleEnableHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/warninglists/view/:warninglistId',
    getWarninglistsViewWarninglistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/warninglists/checkValue',
    postWarninglistsCheckValueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/warninglists/update',
    postWarninglistsUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
