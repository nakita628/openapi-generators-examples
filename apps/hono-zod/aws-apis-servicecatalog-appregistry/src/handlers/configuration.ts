import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagQueryConfigurationSchema } from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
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
  .put(
    '/configuration',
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
        configuration: z
          .object({
            tagQueryConfiguration: z
              .intersection(
                TagQueryConfigurationSchema,
                z
                  .any()
                  .meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Includes all of the AppRegistry settings. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
