import { Hono } from 'hono'
import {
  getActionUpdateAvailabilityOptionsHandler,
  postActionUpdateAvailabilityOptionsHandler,
} from '../routes'

export const actionUpdateAvailabilityOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateAvailabilityOptions',
    getActionUpdateAvailabilityOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAvailabilityOptions',
    postActionUpdateAvailabilityOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
