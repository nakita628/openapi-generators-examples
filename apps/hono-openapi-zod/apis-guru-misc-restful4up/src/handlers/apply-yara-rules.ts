import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApplyYaraRuleSchema, ErrorSchema } from '../components'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  describeRoute({
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    operationId: 'applyYaraRules',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(z.object({ result: ApplyYaraRuleSchema.exactOptional() })) },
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
    z.object({
      file: z.file().meta({ description: 'file' }),
      is_unpacking_required: z.enum(['true', 'false']).exactOptional(),
      rules: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().meta({ description: 'Rule as BASE-64 encoded string' }))
          .min(1)
          .max(10),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
