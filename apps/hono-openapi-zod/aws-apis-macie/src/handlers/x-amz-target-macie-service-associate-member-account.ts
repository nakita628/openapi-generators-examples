import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateMemberAccountRequestSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InternalExceptionSchema,
} from '../components'

export const xAmzTargetMacieServiceAssociateMemberAccountHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.AssociateMemberAccount',
  describeRoute({
    operationId: 'AssociateMemberAccount',
    description:
      '(Discontinued) Associates a specified Amazon Web Services account with Amazon Macie Classic as a member account.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('MacieService.AssociateMemberAccount'),
    }),
  ),
  validator('json', AssociateMemberAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
