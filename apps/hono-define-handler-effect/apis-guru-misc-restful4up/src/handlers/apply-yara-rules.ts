import { Hono } from 'hono'
import { postApplyYaraRulesHandler } from '../routes'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  postApplyYaraRulesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
