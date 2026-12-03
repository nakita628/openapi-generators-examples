import { Elysia, t } from 'elysia'
import { ApplyYaraRulesModel } from './model'

export const applyYaraRules = new Elysia().post('/apply-yara-rules', ({ body }) => { throw new Error('Not implemented') }, {
  body: ApplyYaraRulesModel.applyYaraRulesBody,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    operationId: 'applyYaraRules',
  },
})
