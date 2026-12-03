import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const restapisModeImportHandler = new Hono().post(
  '/restapis#mode=import',
  sValidator(
    'query',
    v.object({
      failonwarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameters: v.optional(v.record(v.string(), StringSchema)),
      mode: v.literal('import'),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      body: v.pipe(
        v.string(),
        v.description(
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
