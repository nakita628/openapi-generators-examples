import { Hono } from 'hono'
import { postGeneratePartialYaraRulesHandler } from '../routes'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  postGeneratePartialYaraRulesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
