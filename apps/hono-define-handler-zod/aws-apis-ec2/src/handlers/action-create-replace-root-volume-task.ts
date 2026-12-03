import { Hono } from 'hono'
import {
  getActionCreateReplaceRootVolumeTaskHandler,
  postActionCreateReplaceRootVolumeTaskHandler,
} from '../routes'

export const actionCreateReplaceRootVolumeTaskHandler = new Hono()
  .get(
    '/#Action=CreateReplaceRootVolumeTask',
    getActionCreateReplaceRootVolumeTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReplaceRootVolumeTask',
    postActionCreateReplaceRootVolumeTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
