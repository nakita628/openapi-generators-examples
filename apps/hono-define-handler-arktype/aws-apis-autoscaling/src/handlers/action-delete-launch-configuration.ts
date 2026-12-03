import { Hono } from 'hono'
import {
  getActionDeleteLaunchConfigurationHandler,
  postActionDeleteLaunchConfigurationHandler,
} from '../routes'

export const actionDeleteLaunchConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteLaunchConfiguration',
    getActionDeleteLaunchConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLaunchConfiguration',
    postActionDeleteLaunchConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
