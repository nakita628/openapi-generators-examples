import { Hono } from 'hono'
import {
  getActionCancelImageLaunchPermissionHandler,
  postActionCancelImageLaunchPermissionHandler,
} from '../routes'

export const actionCancelImageLaunchPermissionHandler = new Hono()
  .get(
    '/#Action=CancelImageLaunchPermission',
    getActionCancelImageLaunchPermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelImageLaunchPermission',
    postActionCancelImageLaunchPermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
