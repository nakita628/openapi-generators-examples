import { Elysia } from 'elysia'
import {
  DescribeHealthServiceStatusForOrganizationResponseSchema,
  HealthServiceAccessStatusForOrganizationSchema,
} from '../../components/schemas'
import { XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel } from './model'

export const xAmzTargetAwshealth20160804Describehealthservicestatusfororganization = new Elysia()
  .model({
    DescribeHealthServiceStatusForOrganizationResponse:
      DescribeHealthServiceStatusForOrganizationResponseSchema,
    HealthServiceAccessStatusForOrganization: HealthServiceAccessStatusForOrganizationSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    ({ headers }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshealth20160804DescribehealthservicestatusfororganizationModel.DescribeHealthServiceStatusForOrganizationHeaders,
      response: { 200: 'DescribeHealthServiceStatusForOrganizationResponse' },
      detail: {
        tags: [],
        description:
          "This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must sign in as an IAM user, assume an IAM role, or sign in as the root user (not recommended) in the organization's management account.",
        operationId: 'DescribeHealthServiceStatusForOrganization',
      },
    },
  )
