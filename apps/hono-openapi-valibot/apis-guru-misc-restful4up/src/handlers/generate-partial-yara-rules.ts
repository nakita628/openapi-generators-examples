import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, YaraSchema } from '../components'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  describeRoute({
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    operationId: 'generatePartialYaraRule',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(v.partial(v.object({ rule: YaraSchema }))) } },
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
      minimum_string_length: v.optional(v.string()),
      strings_to_ignore: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(0),
          v.maxLength(1000),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
