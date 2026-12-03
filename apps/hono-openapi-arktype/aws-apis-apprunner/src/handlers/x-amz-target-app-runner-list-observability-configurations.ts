import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ListObservabilityConfigurationsResponseSchema,
  ListObservabilityConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerListObservabilityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
  describeRoute({
    operationId: 'ListObservabilityConfigurations',
    description:
      '<p>Returns a list of active App Runner observability configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListObservabilityConfigurations</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListObservabilityConfigurationsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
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
      'x-amz-target': "'AppRunner.ListObservabilityConfigurations'",
    }),
  ),
  validator('json', ListObservabilityConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
