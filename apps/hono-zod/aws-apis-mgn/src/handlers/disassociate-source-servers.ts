import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SourceServerIDSchema } from '../components'

export const disassociateSourceServersHandler = new Hono().post(
  '/DisassociateSourceServers',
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
      applicationID: z
        .string()
        .regex(/^app-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Application ID.' }),
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Source server IDs list.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
