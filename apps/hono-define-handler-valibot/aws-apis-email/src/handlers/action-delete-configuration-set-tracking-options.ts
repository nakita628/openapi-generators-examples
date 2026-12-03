import { Hono } from 'hono'
import {
  getActionDeleteConfigurationSetTrackingOptionsHandler,
  postActionDeleteConfigurationSetTrackingOptionsHandler,
} from '../routes'

export const actionDeleteConfigurationSetTrackingOptionsHandler = new Hono()
  .get(
    '/#Action=DeleteConfigurationSetTrackingOptions',
    getActionDeleteConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteConfigurationSetTrackingOptions',
    postActionDeleteConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
