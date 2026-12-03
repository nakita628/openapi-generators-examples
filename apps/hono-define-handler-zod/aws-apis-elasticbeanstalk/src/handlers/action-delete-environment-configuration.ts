import { Hono } from 'hono'
import {
  getActionDeleteEnvironmentConfigurationHandler,
  postActionDeleteEnvironmentConfigurationHandler,
} from '../routes'

export const actionDeleteEnvironmentConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteEnvironmentConfiguration',
    getActionDeleteEnvironmentConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteEnvironmentConfiguration',
    postActionDeleteEnvironmentConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
