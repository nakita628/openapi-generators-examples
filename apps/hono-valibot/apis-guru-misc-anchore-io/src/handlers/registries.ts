import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RegistryConfigurationRequestSchema } from '../components'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    sValidator(
      'query',
      v.partial(
        v.object({
          validate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    sValidator('param', v.object({ registry: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    sValidator('param', v.object({ registry: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          validate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:registry',
    sValidator('param', v.object({ registry: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
