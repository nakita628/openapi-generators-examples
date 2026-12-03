import { Elysia } from 'elysia'
import {
  DescribeStackProvisioningParametersRequestSchema,
  DescribeStackProvisioningParametersResultSchema,
  ParametersSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribestackprovisioningparametersModel } from './model'

export const xAmzTargetOpsworks20130218Describestackprovisioningparameters = new Elysia()
  .model({
    DescribeStackProvisioningParametersRequest: DescribeStackProvisioningParametersRequestSchema,
    DescribeStackProvisioningParametersResult: DescribeStackProvisioningParametersResultSchema,
    Parameters: ParametersSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworks20130218DescribestackprovisioningparametersModel.DescribeStackProvisioningParametersHeaders,
      body: 'DescribeStackProvisioningParametersRequest',
      response: {
        200: 'DescribeStackProvisioningParametersResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Requests a description of a stack\'s provisioning parameters.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        operationId: 'DescribeStackProvisioningParameters',
      },
    },
  )
