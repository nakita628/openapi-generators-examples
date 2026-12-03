import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetAddressBookResponseSchema,
  GetAddressBookRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
  describeRoute({
    operationId: 'GetAddressBook',
    description: 'Gets address the book details by the address book ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAddressBookResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.GetAddressBook'",
    }),
  ),
  validator('json', GetAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
