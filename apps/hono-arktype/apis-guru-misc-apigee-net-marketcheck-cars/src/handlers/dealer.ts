import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dealerHandler = new Hono()
  .get(
    '/dealer/car/uk/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/car/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/heavy-equipment/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/motorcycle/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/rv/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
