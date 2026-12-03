import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(CreateAddressResultSchema) } },
      },
      '480': {
        description: 'InvalidAddressException',
        content: { 'application/json': { schema: resolver(InvalidAddressExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedAddressException',
        content: { 'application/json': { schema: resolver(UnsupportedAddressExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CreateAddress'",
    }),
  ),
  validator('json', CreateAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
