import { Hono } from 'hono'
import {
  getPositionConfigurationsResourceIdentifierResourceTypeHandler,
  putPositionConfigurationsResourceIdentifierResourceTypeHandler,
  getPositionConfigurationsHandler,
} from '../routes'

export const positionConfigurationsHandler = new Hono()
  .get(
    '/position-configurations/:ResourceIdentifier#resourceType',
    getPositionConfigurationsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/position-configurations/:ResourceIdentifier#resourceType',
    putPositionConfigurationsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/position-configurations',
    getPositionConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
