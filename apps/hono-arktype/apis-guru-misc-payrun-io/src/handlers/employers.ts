import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmployerSchema } from '../components'

export const employersHandler = new Hono()
  .get(
    '/Employers',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employers',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Summary',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Tag/:TagId',
    sValidator('param', type({ TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Tags',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/:EffectiveDate',
    sValidator(
      'param',
      type({
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/:EffectiveDate/Summary',
    sValidator(
      'param',
      type({
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
