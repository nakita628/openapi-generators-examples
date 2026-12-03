import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const createApplicationHandler = new Hono().post(
  '/CreateApplication',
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
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
          v.description('Application description.'),
        ),
      ),
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Application name.'),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('Application tags.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
