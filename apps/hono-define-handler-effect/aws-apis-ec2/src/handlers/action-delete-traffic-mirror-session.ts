import { Hono } from 'hono'
import {
  getActionDeleteTrafficMirrorSessionHandler,
  postActionDeleteTrafficMirrorSessionHandler,
} from '../routes'

export const actionDeleteTrafficMirrorSessionHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorSession',
    getActionDeleteTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTrafficMirrorSession',
    postActionDeleteTrafficMirrorSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
