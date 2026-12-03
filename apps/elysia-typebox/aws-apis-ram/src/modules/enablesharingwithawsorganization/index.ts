import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EnableSharingWithAwsOrganizationResponseSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { EnablesharingwithawsorganizationModel } from './model'

export const enablesharingwithawsorganization = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EnableSharingWithAwsOrganizationResponse: EnableSharingWithAwsOrganizationResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/enablesharingwithawsorganization', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EnablesharingwithawsorganizationModel.EnableSharingWithAwsOrganizationHeaders,
    response: {
      200: 'EnableSharingWithAwsOrganizationResponse',
      480: 'OperationNotPermittedException',
      481: 'ServerInternalException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        "<p>Enables resource sharing within your organization in Organizations. This operation creates a service-linked role called <code>AWSServiceRoleForResourceAccessManager</code> that has the IAM managed policy named AWSResourceAccessManagerServiceRolePolicy attached. This role permits RAM to retrieve information about the organization and its structure. This lets you share resources with all of the accounts in the calling account's organization by specifying the organization ID, or all of the accounts in an organizational unit (OU) by specifying the OU ID. Until you enable sharing within the organization, you can specify only individual Amazon Web Services accounts, or for supported resource types, IAM roles and users.</p> <p>You must call this operation from an IAM role or user in the organization's management account.</p> <p/>",
      operationId: 'EnableSharingWithAwsOrganization',
    },
  })
