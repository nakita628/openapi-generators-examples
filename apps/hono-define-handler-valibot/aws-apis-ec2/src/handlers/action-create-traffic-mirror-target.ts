import { Hono } from 'hono'
import {
  getActionCreateTrafficMirrorTargetHandler,
  postActionCreateTrafficMirrorTargetHandler,
} from '../routes'

export const actionCreateTrafficMirrorTargetHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorTarget',
    getActionCreateTrafficMirrorTargetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTrafficMirrorTarget',
    postActionCreateTrafficMirrorTargetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
