import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const restapisModeImportHandler = new Hono().post(
  '/restapis#mode=import',
  sValidator(
    'query',
    z.object({
      failonwarnings: z.stringbool().exactOptional(),
      parameters: z.record(z.string(), StringSchema).exactOptional(),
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
            'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
