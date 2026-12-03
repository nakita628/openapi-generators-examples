import { Hono } from 'hono'
import {
  getActionDeleteTrafficMirrorFilterRuleHandler,
  postActionDeleteTrafficMirrorFilterRuleHandler,
} from '../routes'

export const actionDeleteTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorFilterRule',
    getActionDeleteTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTrafficMirrorFilterRule',
    postActionDeleteTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
