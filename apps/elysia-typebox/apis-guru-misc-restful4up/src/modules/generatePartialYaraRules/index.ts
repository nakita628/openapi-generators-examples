import { Elysia, t } from 'elysia'
import { GeneratePartialYaraRulesModel } from './model'

export const generatePartialYaraRules = new Elysia().post(
  '/generate-partial-yara-rules',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: GeneratePartialYaraRulesModel.generatePartialYaraRuleBody,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      description:
        'generate partial YARA rules for give executable. (Rule without the condition section)',
      operationId: 'generatePartialYaraRule',
    },
  },
)
