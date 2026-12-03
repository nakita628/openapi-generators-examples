import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApplyYaraRuleSchema, ErrorSchema } from '../components'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  describeRoute({
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    operationId: 'applyYaraRules',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(v.partial(v.object({ result: ApplyYaraRuleSchema }))) },
        },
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
    v.object({
      file: v.pipe(v.file(), v.description('file')),
      is_unpacking_required: v.optional(v.picklist(['true', 'false'])),
      rules: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.description('Rule as BASE-64 encoded string'))),
        v.minLength(1),
        v.maxLength(10),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
