import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PolicyBundleSchema, PolicyBundleRecordSchema } from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    sValidator(
      'query',
      type({
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', PolicyBundleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    sValidator('param', type({ policyId: 'string' })),
    sValidator(
      'query',
      type({
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    sValidator('param', type({ policyId: 'string' })),
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', PolicyBundleRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    sValidator('param', type({ policyId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
