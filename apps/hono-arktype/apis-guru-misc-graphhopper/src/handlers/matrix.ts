import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MatrixRequestSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../components'

export const matrixHandler = new Hono()
  .get(
    '/matrix',
    sValidator(
      'query',
      type({
        'point?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_point?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'to_point?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'point_hint?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_point_hint?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'to_point_hint?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'snap_prevention?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'curbside?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'any' | 'right' | 'left'").array(),
        ),
        'from_curbside?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'any' | 'right' | 'left'").array(),
        ),
        'to_curbside?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'any' | 'right' | 'left'").array(),
        ),
        'out_array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'vehicle?': VehicleProfileIdSchema,
        'fail_fast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'turn_costs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix',
    sValidator('json', type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix/calculate',
    sValidator('json', type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/matrix/solution/:jobId', sValidator('param', type({ jobId: 'string' })), (c) => { throw new Error('Not implemented') })
