import { Hono } from 'hono'
import {
  getPackagingConfigurationsHandler,
  postPackagingConfigurationsHandler,
  getPackagingConfigurationsIdHandler,
  deletePackagingConfigurationsIdHandler,
} from '../routes'

export const packagingConfigurationsHandler = new Hono()
  .get(
    '/packaging_configurations',
    getPackagingConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/packaging_configurations',
    postPackagingConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packaging_configurations/:id',
    getPackagingConfigurationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/packaging_configurations/:id',
    deletePackagingConfigurationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
