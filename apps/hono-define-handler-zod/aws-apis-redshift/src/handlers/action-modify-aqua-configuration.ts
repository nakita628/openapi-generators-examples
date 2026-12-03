import { Hono } from 'hono'
import {
  getActionModifyAquaConfigurationHandler,
  postActionModifyAquaConfigurationHandler,
} from '../routes'

export const actionModifyAquaConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyAquaConfiguration',
    getActionModifyAquaConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyAquaConfiguration',
    postActionModifyAquaConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
