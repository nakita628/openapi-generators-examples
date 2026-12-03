import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AssignVendorDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get('/jobs/:jobId', tbValidator('param', Type.Object({ jobId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:jobId/dates',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/jobs/:jobId/files', tbValidator('param', Type.Object({ jobId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:jobId/files/output',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String(),
        fileId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/instructions',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/status',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/vendor',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', AssignVendorDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
