import { Hono } from 'hono'
import {
  getActionCreateTrafficMirrorSessionHandler,
  postActionCreateTrafficMirrorSessionHandler,
} from '../routes'

export const actionCreateTrafficMirrorSessionHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorSession',
    getActionCreateTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTrafficMirrorSession',
    postActionCreateTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
