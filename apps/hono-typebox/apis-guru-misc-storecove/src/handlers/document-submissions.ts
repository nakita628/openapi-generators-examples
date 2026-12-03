import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DocumentSubmissionSchema } from '../components'

export const documentSubmissionsHandler = new Hono()
  .post('/document_submissions', tbValidator('json', DocumentSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    tbValidator(
      'param',
      Type.Object({
        guid: Type.String({ format: 'uuid' }),
        evidence_type: Type.Optional(
          Type.Union([Type.Literal('sending'), Type.Literal('clearing')], { default: 'sending' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
