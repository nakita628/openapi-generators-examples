import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApplicationIDSchema } from '../components'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      applicationIDs: v.pipe(
        v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
        v.description('Application IDs list.'),
      ),
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
