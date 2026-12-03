import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReferenceSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:InstanceId/:ContactId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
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
  .post(
    '/contacts/:InstanceId/:ContactId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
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
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({ description: 'The name of the contact.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({ description: 'The description of the contact.' })
          .exactOptional(),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
