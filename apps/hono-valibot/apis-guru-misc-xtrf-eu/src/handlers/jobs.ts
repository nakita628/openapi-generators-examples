import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AssignVendorDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get('/jobs/:jobId', sValidator('param', v.object({ jobId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:jobId/dates',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/jobs/:jobId/files', sValidator('param', v.object({ jobId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:jobId/files/output',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    sValidator(
      'param',
      v.object({
        jobId: v.string(),
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/instructions',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/status',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/vendor',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', AssignVendorDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
