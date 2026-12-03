import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apikeysModeImportFormatHandler = new Hono().post(
  '/apikeys#mode=import&format',
  sValidator(
    'query',
    type({
      format: "'csv'",
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      mode: "'import'",
    }),
  ),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      body: type('string').describe(
        'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
