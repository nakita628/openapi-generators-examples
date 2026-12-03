import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StandardInclusionExclusionSchema } from '../components'

export const standardsHandler = new Hono()
  .get(
    '/standards',
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': "'technical_service'",
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/standards/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'active?': 'boolean',
        'values?': type({ 'regex?': 'string' }),
        'description?': 'string',
        'inclusions?': type(StandardInclusionExclusionSchema).array(),
        'exclusions?': type(StandardInclusionExclusionSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type',
    sValidator('param', type({ resource_type: "'technical_services'" })),
    sValidator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type/:id',
    sValidator('param', type({ id: 'string', resource_type: "'technical_services'" })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
