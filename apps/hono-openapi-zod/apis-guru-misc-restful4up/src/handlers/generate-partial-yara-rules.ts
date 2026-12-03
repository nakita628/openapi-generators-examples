import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, YaraSchema } from '../components'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  describeRoute({
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    operationId: 'generatePartialYaraRule',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(z.object({ rule: YaraSchema.exactOptional() })) } },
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
      minimum_string_length: z.string().exactOptional(),
      strings_to_ignore: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(0).max(1000),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
