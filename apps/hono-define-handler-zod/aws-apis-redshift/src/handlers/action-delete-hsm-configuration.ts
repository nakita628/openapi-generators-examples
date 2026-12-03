import { Hono } from 'hono'
import {
  getActionDeleteHsmConfigurationHandler,
  postActionDeleteHsmConfigurationHandler,
} from '../routes'

export const actionDeleteHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteHsmConfiguration',
    getActionDeleteHsmConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteHsmConfiguration',
    postActionDeleteHsmConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
