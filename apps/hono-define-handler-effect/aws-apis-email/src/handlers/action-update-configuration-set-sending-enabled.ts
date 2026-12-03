import { Hono } from 'hono'
import {
  getActionUpdateConfigurationSetSendingEnabledHandler,
  postActionUpdateConfigurationSetSendingEnabledHandler,
} from '../routes'

export const actionUpdateConfigurationSetSendingEnabledHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationSetSendingEnabled',
    getActionUpdateConfigurationSetSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateConfigurationSetSendingEnabled',
    postActionUpdateConfigurationSetSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
