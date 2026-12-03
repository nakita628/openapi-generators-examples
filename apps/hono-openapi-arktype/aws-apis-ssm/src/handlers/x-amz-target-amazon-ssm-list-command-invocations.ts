import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  ListCommandInvocationsResultSchema,
  ListCommandInvocationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListCommandInvocationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
  describeRoute({
    operationId: 'ListCommandInvocations',
    description:
      'An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. <code>ListCommandInvocations</code> provide status about command execution.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCommandInvocationsResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidCommandId',
        content: { 'application/json': { schema: resolver(InvalidCommandIdSchema) } },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '483': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
      },
      '484': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.ListCommandInvocations'",
    }),
  ),
  validator('json', ListCommandInvocationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
