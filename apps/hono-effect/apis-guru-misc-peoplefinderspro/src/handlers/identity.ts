import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'galaxy-ap-name': Schema.optionalKey(Schema.String),
        'galaxy-ap-password': Schema.optionalKey(Schema.String),
        'galaxy-search-type': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Address: Schema.optionalKey(
          Schema.Struct({
            addressLine1: Schema.optionalKey(Schema.String),
            addressLine2: Schema.optionalKey(Schema.String),
          }),
        ),
        Age: Schema.optionalKey(Schema.Number),
        Dob: Schema.optionalKey(Schema.String),
        Email: Schema.optionalKey(Schema.String),
        FirstName: Schema.optionalKey(Schema.String),
        LastName: Schema.optionalKey(Schema.String),
        MiddleName: Schema.optionalKey(Schema.String),
        PhoneNumber: Schema.optionalKey(Schema.String),
      }).annotate({
        jsonSchemaExamples: [
          {
            Address: { addressLine1: '', addressLine2: '' },
            Age: 0,
            Dob: '',
            Email: '',
            FirstName: '',
            LastName: '',
            MiddleName: '',
            PhoneNumber: '',
          },
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
