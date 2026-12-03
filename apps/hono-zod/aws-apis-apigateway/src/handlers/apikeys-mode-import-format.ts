import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apikeysModeImportFormatHandler = new Hono().post(
  '/apikeys#mode=import&format',
  sValidator(
    'query',
    z.object({
      format: z.literal('csv'),
      failonwarnings: z.stringbool().exactOptional(),
      mode: z.literal('import'),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      body: z
        .string()
        .meta({
          description:
            'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
