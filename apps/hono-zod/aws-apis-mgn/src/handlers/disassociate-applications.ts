import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApplicationIDSchema } from '../components'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      applicationIDs: z
        .array(ApplicationIDSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Application IDs list.' }),
      waveID: z
        .string()
        .regex(/^wave-[0-9a-zA-Z]{17}$/)
        .length(22)
        .meta({ description: 'Wave ID.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
