import { Hono } from 'hono'
import {
  getActionModifyTrafficMirrorSessionHandler,
  postActionModifyTrafficMirrorSessionHandler,
} from '../routes'

export const actionModifyTrafficMirrorSessionHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorSession',
    getActionModifyTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTrafficMirrorSession',
    postActionModifyTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
