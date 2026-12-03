import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConfigurationPageTypeSchema } from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    sValidator(
      'query',
      z.object({
        name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    sValidator(
      'query',
      z.object({
        enableInMainMenu: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to enable in the main menu.' }),
          )
          .exactOptional(),
        pageType: ConfigurationPageTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
