import { Elysia } from 'elysia'
import {
  CancelJobRequestSchema,
  CancelJobResultSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  KMSRequestFailedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceCanceljobModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceCanceljob = new Elysia()
  .model({
    CancelJobRequest: CancelJobRequestSchema,
    CancelJobResult: CancelJobResultSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    KMSRequestFailedException: KMSRequestFailedExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsiesnowballjobmanagementserviceCanceljobModel.CancelJobHeaders,
    body: 'CancelJobRequest',
    response: {
      200: 'CancelJobResult',
      480: 'InvalidResourceException',
      481: 'InvalidJobStateException',
      482: 'KMSRequestFailedException',
    },
    detail: {
      tags: [],
      description:
        "Cancels the specified job. You can only cancel a job before its <code>JobState</code> value changes to <code>PreparingAppliance</code>. Requesting the <code>ListJobs</code> or <code>DescribeJob</code> action returns a job's <code>JobState</code> as part of the response element data returned.",
      operationId: 'CancelJob',
    },
  })
