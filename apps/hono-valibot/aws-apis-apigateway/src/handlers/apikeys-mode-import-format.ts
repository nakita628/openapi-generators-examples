import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apikeysModeImportFormatHandler = new Hono().post(
  '/apikeys#mode=import&format',
  sValidator(
    'query',
    v.object({
      format: v.literal('csv'),
      failonwarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
