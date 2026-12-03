import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  CreateOrganizationalUnitRequestSchema,
  CreateOrganizationalUnitResponseSchema,
  DuplicateOrganizationalUnitExceptionSchema,
  InvalidInputExceptionSchema,
  OrganizationalUnitSchema,
  OrganizationalUnitArnSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitNameSchema,
  ParentIdSchema,
  ParentNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128CreateorganizationalunitModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Createorganizationalunit = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    CreateOrganizationalUnitRequest: CreateOrganizationalUnitRequestSchema,
    CreateOrganizationalUnitResponse: CreateOrganizationalUnitResponseSchema,
    DuplicateOrganizationalUnitException: DuplicateOrganizationalUnitExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OrganizationalUnit: OrganizationalUnitSchema,
    OrganizationalUnitArn: OrganizationalUnitArnSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitName: OrganizationalUnitNameSchema,
    ParentId: ParentIdSchema,
    ParentNotFoundException: ParentNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128CreateorganizationalunitModel.CreateOrganizationalUnitHeaders,
      body: 'CreateOrganizationalUnitRequest',
      response: {
        200: 'CreateOrganizationalUnitResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConcurrentModificationException',
        483: 'ConstraintViolationException',
        484: 'DuplicateOrganizationalUnitException',
        485: 'InvalidInputException',
        486: 'ParentNotFoundException',
        487: 'ServiceException',
        488: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates an organizational unit (OU) within a root or parent OU. An OU is a container for accounts that enables you to organize your accounts to apply policies according to your business requirements. The number of levels deep that you can nest OUs is dependent upon the policy types enabled for that root. For service control policies, the limit is five.</p> <p>For more information about OUs, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing Organizational Units</a> in the <i>Organizations User Guide.</i> </p> <p>If the request includes tags, then the requester must have the <code>organizations:TagResource</code> permission.</p> <p>This operation can be called only from the organization\'s management account.</p>',
        operationId: 'CreateOrganizationalUnit',
      },
    },
  )
