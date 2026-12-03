import { Hono } from 'hono'
import {
  getNetworkAnalyzerConfigurationsHandler,
  postNetworkAnalyzerConfigurationsHandler,
  getNetworkAnalyzerConfigurationsConfigurationNameHandler,
  deleteNetworkAnalyzerConfigurationsConfigurationNameHandler,
  patchNetworkAnalyzerConfigurationsConfigurationNameHandler,
} from '../routes'

export const networkAnalyzerConfigurationsHandler = new Hono()
  .get(
    '/network-analyzer-configurations',
    getNetworkAnalyzerConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/network-analyzer-configurations',
    postNetworkAnalyzerConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-analyzer-configurations/:ConfigurationName',
    getNetworkAnalyzerConfigurationsConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network-analyzer-configurations/:ConfigurationName',
    deleteNetworkAnalyzerConfigurationsConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/network-analyzer-configurations/:ConfigurationName',
    patchNetworkAnalyzerConfigurationsConfigurationNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
