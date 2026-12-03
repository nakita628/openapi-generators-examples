import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, XpackInfoXPackCategorySchema } from '../components'

export const xpackHandler = new Hono()
  .get(
    '/_xpack',
    sValidator(
      'query',
      type({
        'categories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(XpackInfoXPackCategorySchema).array(),
        ),
        'accept_enterprise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'human?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_xpack/usage',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
