import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateAddressBookResponseSchema,
  UpdateAddressBookRequestSchema,
  NameInUseExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
  describeRoute({
    operationId: 'UpdateAddressBook',
    description: 'Updates address book details by the address book ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateAddressBookResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NameInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.UpdateAddressBook'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateAddressBookRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
