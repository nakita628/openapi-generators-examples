import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exportsHandler = new Hono().get(
  '/exports/#name&version&resourceType&exportType',
  sValidator(
    'query',
    z.object({
      name: z
        .string()
        .regex(/[a-zA-Z_]+/)
        .min(1)
        .max(100),
      version: z
        .string()
        .regex(/[0-9]+/)
        .min(1)
        .max(64),
      resourceType: z.enum(['BOT', 'INTENT', 'SLOT_TYPE']),
      exportType: z.enum(['ALEXA_SKILLS_KIT', 'LEX']),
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
  (c) => { throw new Error('Not implemented') },
)
