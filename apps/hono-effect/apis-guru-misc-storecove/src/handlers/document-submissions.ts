import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { DocumentSubmissionSchema } from '../components'

export const documentSubmissionsHandler = new Hono()
  .post(
    '/document_submissions',
    sValidator('json', Schema.toStandardSchemaV1(DocumentSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          evidence_type: Schema.Literals(['sending', 'clearing']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('sending')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
