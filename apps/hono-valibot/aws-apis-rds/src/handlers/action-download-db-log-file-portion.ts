import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDownloadDbLogFilePortionHandler = new Hono()
  .get(
    '/#Action=DownloadDBLogFilePortion',
    sValidator(
      'query',
      v.object({
        DBInstanceIdentifier: v.string(),
        LogFileName: v.string(),
        Marker: v.optional(v.string()),
        NumberOfLines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=DownloadDBLogFilePortion',
    sValidator(
      'query',
      v.object({
        NumberOfLines: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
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
