import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AppPkgInfoModificationsSchema, CreateAppPkgSchema } from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'all_fields?': 'string',
        'fields?': 'string',
        'exclude_fields?': 'string',
        'exclude_default?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app_packages', sValidator('json', CreateAppPkgSchema), (c) => { throw new Error('Not implemented') })
  .get('/app_packages/:appPkgId', sValidator('param', type({ appPkgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/app_packages/:appPkgId', sValidator('param', type({ appPkgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/app_packages/:appPkgId',
    sValidator('param', type({ appPkgId: 'string' })),
    sValidator('json', AppPkgInfoModificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    sValidator('param', type({ appPkgId: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'all_fields?': 'string',
        'fields?': 'string',
        'exclude_fields?': 'string',
        'exclude_default?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', type({ appPkgId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', type({ appPkgId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
