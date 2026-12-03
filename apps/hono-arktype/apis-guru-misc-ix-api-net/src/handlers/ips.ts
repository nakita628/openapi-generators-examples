import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IpAddressRequestSchema,
  IpAddressUpdateSchema,
  IpAddressUpdatePartialSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'network_service?': 'string',
        'network_service_config?': 'string',
        'network_feature?': 'string',
        'network_feature_config?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fqdn?': 'string',
        'prefix_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'valid_not_before?': 'string',
        'valid_not_after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ips', sValidator('json', IpAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ips/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })
  .put(
    '/ips/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', IpAddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', IpAddressUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
