import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AssignVendorDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get('/jobs/:jobId', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:jobId/dates',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/jobs/:jobId/files', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:jobId/files/output',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    sValidator('param', z.object({ jobId: z.string(), fileId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/instructions',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/status',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/vendor',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', AssignVendorDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
