import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  CreateAddressBookResponseSchema,
  CreateAddressBookRequestSchema,
  AlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
  describeRoute({
    operationId: 'CreateAddressBook',
    description: 'Creates an address book with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAddressBookResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.CreateAddressBook'",
    }),
  ),
  validator('json', CreateAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
