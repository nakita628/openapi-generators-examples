import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagQueryConfigurationSchema } from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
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
    '/configuration',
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
        configuration: v.pipe(
          v.partial(
            v.object({
              tagQueryConfiguration: v.intersect([
                TagQueryConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(' Includes the definition of a <code>tagQuery</code>. '),
                ),
              ]),
            }),
          ),
          v.description(' Includes all of the AppRegistry settings. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
