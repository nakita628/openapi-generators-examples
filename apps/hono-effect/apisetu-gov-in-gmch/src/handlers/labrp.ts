import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

export const labrpHandler = new Hono().post(
  '/labrp/certificate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            reportdate: Schema.String.annotate({
              description: 'Report Date in DDMMYYYY format',
              jsonSchemaExamples: ['25011980 or NA if report date is not available'],
            }),
            uhid: Schema.String.annotate({
              description: 'UHID/Health ID',
              jsonSchemaExamples: [
                '150801XXX - If multiple laboratory reports are found only the latest report will be fetched',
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
