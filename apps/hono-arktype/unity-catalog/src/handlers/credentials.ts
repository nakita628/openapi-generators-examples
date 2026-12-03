import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateCredentialRequestSchema,
  UpdateCredentialRequestSchema,
  CredentialPurposeSchema,
} from '../components'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
          ),
        'page_token?': 'string',
        'purpose?': CredentialPurposeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credentials', sValidator('json', CreateCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/credentials/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/credentials/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credentials/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', UpdateCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
