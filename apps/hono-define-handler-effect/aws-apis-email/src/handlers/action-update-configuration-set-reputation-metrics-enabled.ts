import { Hono } from 'hono'
import {
  getActionUpdateConfigurationSetReputationMetricsEnabledHandler,
  postActionUpdateConfigurationSetReputationMetricsEnabledHandler,
} from '../routes'

export const actionUpdateConfigurationSetReputationMetricsEnabledHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    getActionUpdateConfigurationSetReputationMetricsEnabledHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    postActionUpdateConfigurationSetReputationMetricsEnabledHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
