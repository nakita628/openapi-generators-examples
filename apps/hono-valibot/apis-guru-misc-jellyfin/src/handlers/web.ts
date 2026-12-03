import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConfigurationPageTypeSchema } from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    sValidator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.nullable(v.string()), v.description('The name of the page.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    sValidator(
      'query',
      v.partial(
        v.object({
          enableInMainMenu: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to enable in the main menu.'),
          ),
          pageType: ConfigurationPageTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
