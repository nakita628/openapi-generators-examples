import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        point: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from_point: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        to_point: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        point_hint: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from_point_hint: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        to_point_hint: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        snap_prevention: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        curbside: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['any', 'right', 'left'])),
          )
          .exactOptional(),
        from_curbside: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['any', 'right', 'left'])),
          )
          .exactOptional(),
        to_curbside: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['any', 'right', 'left'])),
          )
          .exactOptional(),
        out_array: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        fail_fast: z.stringbool().default(true).exactOptional(),
        turn_costs: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix',
    sValidator('json', z.xor([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix/calculate',
    sValidator('json', z.xor([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/matrix/solution/:jobId', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
