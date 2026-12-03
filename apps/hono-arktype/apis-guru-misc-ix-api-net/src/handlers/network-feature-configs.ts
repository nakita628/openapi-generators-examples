import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigUpdateSchema,
  NetworkFeatureConfigUpdatePartialSchema,
} from '../components'

export const networkFeatureConfigsHandler = new Hono()
  .get(
    '/network-feature-configs',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'type?': "'route_server'",
        'service_config?': 'string',
        'network_feature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-feature-configs',
    sValidator('json', NetworkFeatureConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-feature-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-feature-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkFeatureConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-feature-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-feature-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkFeatureConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
