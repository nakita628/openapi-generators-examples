import { Hono } from 'hono'
import {
  getActionDeleteConfigurationSetEventDestinationHandler,
  postActionDeleteConfigurationSetEventDestinationHandler,
} from '../routes'

export const actionDeleteConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=DeleteConfigurationSetEventDestination',
    getActionDeleteConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteConfigurationSetEventDestination',
    postActionDeleteConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
