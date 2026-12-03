import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateAddressResultSchema,
  CreateAddressRequestSchema,
  InvalidAddressExceptionSchema,
  UnsupportedAddressExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
  describeRoute({
    operationId: 'CreateAddress',
    description:
      'Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAddressResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidAddressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAddressExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnsupportedAddressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedAddressExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.CreateAddress'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
