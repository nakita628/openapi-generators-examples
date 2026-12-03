import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.AssociateContactWithAddressBook'),
    }),
  ),
  validator('json', AssociateContactWithAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
