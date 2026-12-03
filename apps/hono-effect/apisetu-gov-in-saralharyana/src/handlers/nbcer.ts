import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

export const nbcerHandler = new Hono().post(
  '/nbcer/certificate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            RefNo: Schema.String.annotate({
              description: 'Reference No.',
              jsonSchemaExamples: ['SRHR/2017/231234'],
            }),
            TokenNo: Schema.String.annotate({
              description: 'Token No.',
              jsonSchemaExamples: [
                '2912337nNn123 or date of issue in dd/mm/yyyy format if token number is less than 8 chars',
              ],
            }),
          }),
        ),
        consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
        format: Schema.Literal('pdf').annotate({
          description: 'The format of the certificate in response.',
        }),
        txnId: Schema.String.check(Schema.isUUID()).annotate({
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
