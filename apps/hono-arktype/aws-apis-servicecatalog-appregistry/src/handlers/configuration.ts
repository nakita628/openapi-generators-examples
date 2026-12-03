import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagQueryConfigurationSchema } from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/configuration',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        configuration: type({
          'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
            type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
          ),
        }).describe(' Includes all of the AppRegistry settings. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
