import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationsListSchema,
  InvalidNextTokenExceptionSchema,
  ListApplicationsInputSchema,
  ListApplicationsOutputSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListapplicationsModel } from './model'

export const xAmzTargetCodedeploy20141006Listapplications = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationsList: ApplicationsListSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListApplicationsInput: ListApplicationsInputSchema,
    ListApplicationsOutput: ListApplicationsOutputSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.ListApplications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodedeploy20141006ListapplicationsModel.ListApplicationsQuery,
    headers: XAmzTargetCodedeploy20141006ListapplicationsModel.ListApplicationsHeaders,
    body: 'ListApplicationsInput',
    response: { 200: 'ListApplicationsOutput', 480: 'InvalidNextTokenException' },
    detail: {
      tags: [],
      description:
        'Lists the applications registered with the IAM user or Amazon Web Services account.',
      operationId: 'ListApplications',
    },
  })
