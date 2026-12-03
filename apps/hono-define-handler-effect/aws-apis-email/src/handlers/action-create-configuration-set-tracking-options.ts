import { Hono } from 'hono'
import {
  getActionCreateConfigurationSetTrackingOptionsHandler,
  postActionCreateConfigurationSetTrackingOptionsHandler,
} from '../routes'

export const actionCreateConfigurationSetTrackingOptionsHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationSetTrackingOptions',
    getActionCreateConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateConfigurationSetTrackingOptions',
    postActionCreateConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
