import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InternalServerErrorSchema, TerminateJobFlowsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceTerminateJobFlowsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
  describeRoute({
    operationId: 'TerminateJobFlows',
    description:
      '<p>TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created.</p> <p>The maximum number of clusters allowed is 10. The call to <code>TerminateJobFlows</code> is asynchronous. Depending on the configuration of the cluster, it may take up to 1-5 minutes for the cluster to completely terminate and release allocated resources, such as Amazon EC2 instances.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.TerminateJobFlows'",
    }),
  ),
  validator('json', TerminateJobFlowsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
