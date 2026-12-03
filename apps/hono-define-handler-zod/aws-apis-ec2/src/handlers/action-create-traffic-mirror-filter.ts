import { Hono } from 'hono'
import {
  getActionCreateTrafficMirrorFilterHandler,
  postActionCreateTrafficMirrorFilterHandler,
} from '../routes'

export const actionCreateTrafficMirrorFilterHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorFilter',
    getActionCreateTrafficMirrorFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTrafficMirrorFilter',
    postActionCreateTrafficMirrorFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
