import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listExportErrorsHandler = new Hono().post(
  '/ListExportErrors',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      exportID: z
        .string()
        .regex(/^export-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'List export errors request export id.' }),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'List export errors request max results.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'List export errors request next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
