import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApplicationIDSchema } from '../components'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        applicationIDs: Schema.Array(ApplicationIDSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(50))
          .annotate({ description: 'Application IDs list.' }),
        waveID: Schema.String.check(
          Schema.isPattern(/^wave-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 22, {
            expected: 'a string of 22 characters',
          }),
        ).annotate({ description: 'Wave ID.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
