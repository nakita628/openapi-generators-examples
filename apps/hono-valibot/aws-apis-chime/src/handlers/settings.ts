import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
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
  .put(
    '/settings',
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
          BusinessCalling: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
            ),
          ),
          VoiceConnector: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/phone-number',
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
  .put(
    '/settings/phone-number',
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
        CallingName: v.pipe(
          v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
          v.description('The default outbound calling name for the account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
