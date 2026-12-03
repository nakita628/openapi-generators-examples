import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('MacieService.ListMemberAccounts'),
    }),
  ),
  validator('json', ListMemberAccountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
