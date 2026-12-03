import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  InvalidInputExceptionSchema,
  RegisterCrossAccountAccessRoleRequestSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceRegistercrossaccountaccessroleModel } from './model'

export const xAmzTargetInspectorserviceRegistercrossaccountaccessrole = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidCrossAccountRoleException: InvalidCrossAccountRoleExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegisterCrossAccountAccessRoleRequest: RegisterCrossAccountAccessRoleRequestSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetInspectorserviceRegistercrossaccountaccessroleModel.RegisterCrossAccountAccessRoleHeaders,
      body: 'RegisterCrossAccountAccessRoleRequest',
      response: {
        200: t.Void(),
        480: 'InternalException',
        481: 'InvalidInputException',
        482: 'AccessDeniedException',
        483: 'InvalidCrossAccountRoleException',
        484: 'ServiceTemporarilyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments.',
        operationId: 'RegisterCrossAccountAccessRole',
      },
    },
  )
