import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MacAddressRequestSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'network_service_config?': 'string',
        'address?': 'string',
        'assigned_at?': 'string',
        'valid_not_before?': 'string',
        'valid_not_after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/macs', sValidator('json', MacAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/macs/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })
  .delete('/macs/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })
