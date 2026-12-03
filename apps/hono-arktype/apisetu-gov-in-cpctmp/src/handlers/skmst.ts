import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const skmstHandler = new Hono().post(
  '/skmst/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        txt10thRollNo: type('string').describe('10thRollNumber'),
        txtCandidateAppSeq: type('string').describe('Registration Number'),
        txtExamDate: type('string').describe('ExamDate'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
