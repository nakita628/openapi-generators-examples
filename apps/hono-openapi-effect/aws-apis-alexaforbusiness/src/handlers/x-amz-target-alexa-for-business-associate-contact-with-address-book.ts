import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  AssociateContactWithAddressBookResponseSchema,
  AssociateContactWithAddressBookRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
  describeRoute({
    operationId: 'AssociateContactWithAddressBook',
    description: 'Associates a contact with a given address book.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AssociateContactWithAddressBookResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.AssociateContactWithAddressBook'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateContactWithAddressBookRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
