import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RigCapacityChangeSchema } from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    sValidator('param', type({ clusterID: 'string.uuid', rigID: 'string' })),
    sValidator('json', RigCapacityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    sValidator('param', type({ clusterID: 'string.uuid', instanceID: 'string' })),
    sValidator(
      'query',
      type({
        decrementDesired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    sValidator('param', type({ clusterID: 'string.uuid', rigID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    sValidator('param', type({ clusterID: 'string.uuid', rigID: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
