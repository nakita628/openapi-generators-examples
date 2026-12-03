import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

export const svcerHandler = new Hono().post(
  '/svcer/certificate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            DOB: Schema.String.annotate({
              description: 'Date of Birth',
              jsonSchemaExamples: ['dd-mm-yyyy'],
            }),
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            ROLL: Schema.String.annotate({
              description: 'Roll No.',
              jsonSchemaExamples: ['18110000'],
            }),
            YOP: Schema.String.annotate({
              description: 'Year of Passing',
              jsonSchemaExamples: ['2018'],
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
