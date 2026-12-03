import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LoggingLevelSchema } from '../components'

export const loggingHandler = new Hono()
  .get(
    '/logging',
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
    '/logging',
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
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
              ]),
            }),
          ),
          v.description('Contains logging options.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
