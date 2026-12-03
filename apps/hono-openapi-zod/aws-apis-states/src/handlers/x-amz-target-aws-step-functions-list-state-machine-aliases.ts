import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArnSchema,
  StateMachineDeletingSchema,
  ResourceNotFoundSchema,
  StateMachineDoesNotExistSchema,
  InvalidTokenSchema,
  ListStateMachineAliasesOutputSchema,
  ListStateMachineAliasesInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListStateMachineAliasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
  describeRoute({
    operationId: 'ListStateMachineAliases',
    description:
      '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">aliases</a> for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. </p> <p>To list aliases that reference a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, you can specify the version ARN in the <code>stateMachineArn</code> parameter.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStateMachineAliasesOutputSchema) } },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '481': {
        description: 'InvalidToken',
        content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
      },
      '482': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '483': {
        description: 'StateMachineDoesNotExist',
        content: { 'application/json': { schema: resolver(StateMachineDoesNotExistSchema) } },
      },
      '484': {
        description: 'StateMachineDeleting',
        content: { 'application/json': { schema: resolver(StateMachineDeletingSchema) } },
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
      'x-amz-target': z.literal('AWSStepFunctions.ListStateMachineAliases'),
    }),
  ),
  validator('json', ListStateMachineAliasesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
