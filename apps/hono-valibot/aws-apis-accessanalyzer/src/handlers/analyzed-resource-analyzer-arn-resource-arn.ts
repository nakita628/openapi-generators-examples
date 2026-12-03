import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const analyzedResourceAnalyzerArnResourceArnHandler = new Hono().get(
  '/analyzed-resource#analyzerArn&resourceArn',
  sValidator(
    'query',
    v.object({
      analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      resourceArn: v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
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
