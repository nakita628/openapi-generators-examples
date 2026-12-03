import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentSubmissionSchema } from '../components'

export const documentSubmissionsHandler = new Hono()
  .post('/document_submissions', sValidator('json', DocumentSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    sValidator(
      'param',
      z.object({
        guid: z.uuid(),
        evidence_type: z.enum(['sending', 'clearing']).default('sending'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
