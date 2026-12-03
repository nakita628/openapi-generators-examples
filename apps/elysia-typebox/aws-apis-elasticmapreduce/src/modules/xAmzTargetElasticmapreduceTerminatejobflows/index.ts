import { Elysia, t } from 'elysia'
import {
  InternalServerErrorSchema,
  TerminateJobFlowsInputSchema,
  XmlStringSchema,
  XmlStringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceTerminatejobflowsModel } from './model'

export const xAmzTargetElasticmapreduceTerminatejobflows = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    TerminateJobFlowsInput: TerminateJobFlowsInputSchema,
    XmlString: XmlStringSchema,
    XmlStringList: XmlStringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceTerminatejobflowsModel.TerminateJobFlowsHeaders,
    body: 'TerminateJobFlowsInput',
    response: { 200: t.Void(), 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created.</p> <p>The maximum number of clusters allowed is 10. The call to <code>TerminateJobFlows</code> is asynchronous. Depending on the configuration of the cluster, it may take up to 1-5 minutes for the cluster to completely terminate and release allocated resources, such as Amazon EC2 instances.</p>',
      operationId: 'TerminateJobFlows',
    },
  })
