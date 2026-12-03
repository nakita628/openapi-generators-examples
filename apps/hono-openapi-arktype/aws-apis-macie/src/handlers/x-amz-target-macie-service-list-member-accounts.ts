import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalExceptionSchema,
  ListMemberAccountsResultSchema,
  ListMemberAccountsRequestSchema,
} from '../components'

export const xAmzTargetMacieServiceListMemberAccountsHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListMemberAccounts',
  describeRoute({
    operationId: 'ListMemberAccounts',
    description:
      '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMemberAccountsResultSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'MacieService.ListMemberAccounts'",
    }),
  ),
  validator('json', ListMemberAccountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
