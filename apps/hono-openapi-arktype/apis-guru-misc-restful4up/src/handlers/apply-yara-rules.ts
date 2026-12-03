import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApplyYaraRuleSchema, ErrorSchema } from '../components'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  describeRoute({
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    operationId: 'applyYaraRules',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(type({ 'result?': ApplyYaraRuleSchema })) } },
        description: 'Yara rules',
      },
      '400': {
        content: { '*/*': { schema: resolver(ErrorSchema) } },
        description: 'request error',
      },
      '500': { content: { '*/*': { schema: resolver(ErrorSchema) } }, description: 'server error' },
    },
  }),
  validator(
    'form',
    type({
      file: type('File').describe('file'),
      'is_unpacking_required?': "'true' | 'false'",
      rules: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').describe('Rule as BASE-64 encoded string')).array()).and(
          type('1 <= unknown[] <= 10'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
