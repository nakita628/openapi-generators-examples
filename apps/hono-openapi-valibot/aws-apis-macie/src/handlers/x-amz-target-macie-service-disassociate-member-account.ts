import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalExceptionSchema,
  DisassociateMemberAccountRequestSchema,
} from '../components'

export const xAmzTargetMacieServiceDisassociateMemberAccountHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
  describeRoute({
    operationId: 'DisassociateMemberAccount',
    description: '(Discontinued) Removes the specified member account from Amazon Macie Classic.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': v.literal('MacieService.DisassociateMemberAccount'),
    }),
  ),
  validator('json', DisassociateMemberAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
