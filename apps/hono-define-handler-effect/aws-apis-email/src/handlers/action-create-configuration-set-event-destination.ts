import { Hono } from 'hono'
import {
  getActionCreateConfigurationSetEventDestinationHandler,
  postActionCreateConfigurationSetEventDestinationHandler,
} from '../routes'

export const actionCreateConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationSetEventDestination',
    getActionCreateConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateConfigurationSetEventDestination',
    postActionCreateConfigurationSetEventDestinationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
