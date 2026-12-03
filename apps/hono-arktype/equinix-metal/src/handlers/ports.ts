import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PortAssignInputSchema,
  PortConvertLayer3InputSchema,
  PortVlanAssignmentBatchCreateInputSchema,
} from '../components'

export const portsHandler = new Hono()
  .get(
    '/ports/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/assign',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/bond',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'bulk_enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-2',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-3',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PortConvertLayer3InputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/disbond',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'bulk_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/native-vlan',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        vnid: 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ports/:id/native-vlan',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/unassign',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/:assignment_id',
    sValidator('param', type({ id: 'string.uuid', assignment_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/vlan-assignments/batches',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PortVlanAssignmentBatchCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches/:batch_id',
    sValidator('param', type({ id: 'string.uuid', batch_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
