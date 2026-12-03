import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const exportsHandler = new Hono().get(
  '/exports/#name&version&resourceType&exportType',
  sValidator(
    'query',
    v.object({
      name: v.pipe(v.string(), v.regex(/[a-zA-Z_]+/), v.minCodePoints(1), v.maxCodePoints(100)),
      version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      resourceType: v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
      exportType: v.picklist(['ALEXA_SKILLS_KIT', 'LEX']),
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
  (c) => { throw new Error('Not implemented') },
)
