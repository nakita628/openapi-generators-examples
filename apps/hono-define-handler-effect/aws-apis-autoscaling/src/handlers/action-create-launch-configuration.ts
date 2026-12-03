import { Hono } from 'hono'
import {
  getActionCreateLaunchConfigurationHandler,
  postActionCreateLaunchConfigurationHandler,
} from '../routes'

export const actionCreateLaunchConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateLaunchConfiguration',
    getActionCreateLaunchConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLaunchConfiguration',
    postActionCreateLaunchConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
