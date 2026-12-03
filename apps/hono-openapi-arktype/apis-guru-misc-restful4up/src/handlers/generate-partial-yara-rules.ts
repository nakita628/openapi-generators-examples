import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, YaraSchema } from '../components'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  describeRoute({
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    operationId: 'generatePartialYaraRule',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(type({ 'rule?': YaraSchema })) } },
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
      'minimum_string_length?': 'string',
      'strings_to_ignore?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('0 <= unknown[] <= 1000')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
