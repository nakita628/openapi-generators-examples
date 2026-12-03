import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

export const tripcHandler = new Hono().post(
  '/tripc/certificate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            UDF1: Schema.String.annotate({
              description: 'Policy No',
              jsonSchemaExamples: ['0000001234567890-001'],
            }),
            UDF2: Schema.String.annotate({
              description: 'Verification Value',
              jsonSchemaExamples: [
                'For Motor- Enter Last 5 Digits of Engine/Chasis No. Or Full RegNo - For Others- Enter Mobile No.',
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
