import { Elysia } from 'elysia'
import {
  CompletionEstimationSchema,
  ProvisioningJobCompletionSchema,
  ProvisioningJobInfoSchema,
  ProvisioningJobStatusSchema,
} from '../../components/schemas'
import { ProvisioningjobsModel } from './model'

export const provisioningjobs = new Elysia()
  .model({
    CompletionEstimation: CompletionEstimationSchema,
    ProvisioningJobCompletion: ProvisioningJobCompletionSchema,
    ProvisioningJobInfo: ProvisioningJobInfoSchema,
    ProvisioningJobStatus: ProvisioningJobStatusSchema,
  })
  .get('/provisioningjobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvisioningjobsModel.getProvisioningjobsByJobIdParams,
    query: ProvisioningjobsModel.getProvisioningjobsByJobIdQuery,
    response: { 200: 'ProvisioningJobInfo', 201: 'ProvisioningJobCompletion' },
    detail: {
      tags: ['Provisioning jobs'],
      summary: 'Detail of a provisioning job',
      description:
        'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
      operationId: 'getProvisioningjobsByJobId',
    },
  })
