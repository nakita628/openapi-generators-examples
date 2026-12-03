import { Hono } from 'hono'
import {
  getDomainConfigurationsDomainConfigurationNameHandler,
  putDomainConfigurationsDomainConfigurationNameHandler,
  postDomainConfigurationsDomainConfigurationNameHandler,
  deleteDomainConfigurationsDomainConfigurationNameHandler,
  getDomainConfigurationsHandler,
} from '../routes'

export const domainConfigurationsHandler = new Hono()
  .get(
    '/domainConfigurations/:domainConfigurationName',
    getDomainConfigurationsDomainConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domainConfigurations/:domainConfigurationName',
    putDomainConfigurationsDomainConfigurationNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domainConfigurations/:domainConfigurationName',
    postDomainConfigurationsDomainConfigurationNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/domainConfigurations/:domainConfigurationName',
    deleteDomainConfigurationsDomainConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domainConfigurations',
    getDomainConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
