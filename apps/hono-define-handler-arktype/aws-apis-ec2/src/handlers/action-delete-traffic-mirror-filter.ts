import { Hono } from 'hono'
import {
  getActionDeleteTrafficMirrorFilterHandler,
  postActionDeleteTrafficMirrorFilterHandler,
} from '../routes'

export const actionDeleteTrafficMirrorFilterHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorFilter',
    getActionDeleteTrafficMirrorFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTrafficMirrorFilter',
    postActionDeleteTrafficMirrorFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
