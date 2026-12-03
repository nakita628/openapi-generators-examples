import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

export const ror1bHandler = new Hono().post(
  '/ror1b/certificate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            khatano: Schema.String.annotate({
              description: 'Khata No.',
              jsonSchemaExamples: ['xxx1'],
            }),
            level1: Schema.String.annotate({
              description: 'District',
              jsonSchemaExamples: ['None'],
            }),
            level2: Schema.String.annotate({
              description: 'Tahasil',
              jsonSchemaExamples: ['None'],
            }),
            level3: Schema.String.annotate({
              description: 'Village',
              jsonSchemaExamples: ['None'],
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
