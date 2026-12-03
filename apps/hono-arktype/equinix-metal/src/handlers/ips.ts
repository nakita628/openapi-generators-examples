import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IPAssignmentUpdateInputSchema,
  FindIPAvailabilitiesCidrParameterSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ips/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ips/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', IPAssignmentUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/available',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ cidr: FindIPAvailabilitiesCidrParameterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/:id/customdata', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
