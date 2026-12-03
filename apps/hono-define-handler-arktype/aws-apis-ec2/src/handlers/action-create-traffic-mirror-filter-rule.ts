import { Hono } from 'hono'
import {
  getActionCreateTrafficMirrorFilterRuleHandler,
  postActionCreateTrafficMirrorFilterRuleHandler,
} from '../routes'

export const actionCreateTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorFilterRule',
    getActionCreateTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTrafficMirrorFilterRule',
    postActionCreateTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
