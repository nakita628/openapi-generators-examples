import { Hono } from 'hono'
import {
  getActionModifyTrafficMirrorFilterRuleHandler,
  postActionModifyTrafficMirrorFilterRuleHandler,
} from '../routes'

export const actionModifyTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorFilterRule',
    getActionModifyTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTrafficMirrorFilterRule',
    postActionModifyTrafficMirrorFilterRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
