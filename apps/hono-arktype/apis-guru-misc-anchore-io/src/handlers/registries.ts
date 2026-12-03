import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegistryConfigurationRequestSchema } from '../components'

export const registriesHandler = new Hono()
  .get('/registries', sValidator('header', type({ 'x-anchore-account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/registries',
    sValidator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    sValidator('param', type({ registry: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    sValidator('param', type({ registry: 'string' })),
    sValidator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:registry',
    sValidator('param', type({ registry: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
