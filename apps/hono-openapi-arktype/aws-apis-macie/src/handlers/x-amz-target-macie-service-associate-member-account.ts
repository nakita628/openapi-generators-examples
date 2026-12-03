import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.AssociateMemberAccount'",
    }),
  ),
  validator('json', AssociateMemberAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
