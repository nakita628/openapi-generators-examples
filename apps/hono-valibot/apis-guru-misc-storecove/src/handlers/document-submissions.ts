import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocumentSubmissionSchema } from '../components'

export const documentSubmissionsHandler = new Hono()
  .post('/document_submissions', sValidator('json', DocumentSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        evidence_type: v.optional(v.picklist(['sending', 'clearing']), 'sending'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
