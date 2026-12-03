import { Hono } from 'hono'
import {
  getActionUpdateConfigurationSetTrackingOptionsHandler,
  postActionUpdateConfigurationSetTrackingOptionsHandler,
} from '../routes'

export const actionUpdateConfigurationSetTrackingOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationSetTrackingOptions',
    getActionUpdateConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateConfigurationSetTrackingOptions',
    postActionUpdateConfigurationSetTrackingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
