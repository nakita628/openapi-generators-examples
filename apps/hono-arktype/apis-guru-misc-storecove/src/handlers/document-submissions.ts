import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocumentSubmissionSchema } from '../components'

export const documentSubmissionsHandler = new Hono()
  .post('/document_submissions', sValidator('json', DocumentSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    sValidator('param', type({ guid: 'string.uuid', evidence_type: "'sending' | 'clearing'" })),
    (c) => { throw new Error('Not implemented') },
  )
