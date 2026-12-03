import { Hono } from 'hono'
import {
  getActionDeleteTrafficMirrorTargetHandler,
  postActionDeleteTrafficMirrorTargetHandler,
} from '../routes'

export const actionDeleteTrafficMirrorTargetHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorTarget',
    getActionDeleteTrafficMirrorTargetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTrafficMirrorTarget',
    postActionDeleteTrafficMirrorTargetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
