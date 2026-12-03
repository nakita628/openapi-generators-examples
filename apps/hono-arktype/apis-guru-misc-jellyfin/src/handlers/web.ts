import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConfigurationPageTypeSchema } from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    sValidator('query', type({ 'name?': type('string | null').describe('The name of the page.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    sValidator(
      'query',
      type({
        'enableInMainMenu?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable in the main menu.'),
        ),
        'pageType?': ConfigurationPageTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
