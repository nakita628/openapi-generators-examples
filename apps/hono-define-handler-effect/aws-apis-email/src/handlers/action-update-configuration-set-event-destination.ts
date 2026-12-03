import { Hono } from 'hono'
import {
  getActionUpdateConfigurationSetEventDestinationHandler,
  postActionUpdateConfigurationSetEventDestinationHandler,
} from '../routes'

export const actionUpdateConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationSetEventDestination',
    getActionUpdateConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateConfigurationSetEventDestination',
    postActionUpdateConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
