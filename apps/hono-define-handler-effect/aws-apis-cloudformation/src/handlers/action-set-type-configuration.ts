import { Hono } from 'hono'
import {
  getActionSetTypeConfigurationHandler,
  postActionSetTypeConfigurationHandler,
} from '../routes'

export const actionSetTypeConfigurationHandler = new Hono()
  .get(
    '/#Action=SetTypeConfiguration',
    getActionSetTypeConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetTypeConfiguration',
    postActionSetTypeConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
