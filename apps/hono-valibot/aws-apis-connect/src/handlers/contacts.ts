import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReferenceSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:InstanceId/:ContactId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
  .post(
    '/contacts/:InstanceId/:ContactId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description('The name of the contact.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
            v.description('The description of the contact.'),
          ),
          References: v.pipe(
            v.record(v.string(), ReferenceSchema),
            v.description(
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
