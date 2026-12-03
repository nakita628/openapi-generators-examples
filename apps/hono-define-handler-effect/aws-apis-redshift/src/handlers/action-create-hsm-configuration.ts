import { Hono } from 'hono'
import {
  getActionCreateHsmConfigurationHandler,
  postActionCreateHsmConfigurationHandler,
} from '../routes'

export const actionCreateHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateHsmConfiguration',
    getActionCreateHsmConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateHsmConfiguration',
    postActionCreateHsmConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
