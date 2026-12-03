import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(AssociateContactWithAddressBookResponseSchema) },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.AssociateContactWithAddressBook'),
    }),
  ),
  validator('json', AssociateContactWithAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
