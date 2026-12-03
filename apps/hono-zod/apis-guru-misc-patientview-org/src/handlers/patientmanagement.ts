import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PatientManagementSchema } from '../components'

export const patientmanagementHandler = new Hono()
  .get('/patientmanagement/diagnoses', (c) => { throw new Error('Not implemented') })
  .get('/patientmanagement/lookuptypes', (c) => { throw new Error('Not implemented') })
  .post('/patientmanagement/validate', sValidator('json', PatientManagementSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    sValidator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    sValidator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PatientManagementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId/surgeries',
    sValidator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PatientManagementSchema),
    (c) => { throw new Error('Not implemented') },
  )
