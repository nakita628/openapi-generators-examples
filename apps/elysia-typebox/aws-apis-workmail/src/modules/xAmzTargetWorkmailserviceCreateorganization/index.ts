import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CreateOrganizationRequestSchema,
  CreateOrganizationResponseSchema,
  DirectoryIdSchema,
  DirectoryInUseExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  DomainSchema,
  DomainNameSchema,
  DomainsSchema,
  HostedZoneIdSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreateorganizationModel } from './model'

export const xAmzTargetWorkmailserviceCreateorganization = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CreateOrganizationRequest: CreateOrganizationRequestSchema,
    CreateOrganizationResponse: CreateOrganizationResponseSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryInUseException: DirectoryInUseExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    Domain: DomainSchema,
    DomainName: DomainNameSchema,
    Domains: DomainsSchema,
    HostedZoneId: HostedZoneIdSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationName: OrganizationNameSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateOrganization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCreateorganizationModel.CreateOrganizationHeaders,
    body: 'CreateOrganizationRequest',
    response: {
      200: 'CreateOrganizationResponse',
      480: 'InvalidParameterException',
      481: 'DirectoryInUseException',
      482: 'DirectoryUnavailableException',
      483: 'LimitExceededException',
      484: 'NameAvailabilityException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new WorkMail organization. Optionally, you can choose to associate an existing AWS Directory Service directory with your organization. If an AWS Directory Service directory ID is specified, the organization alias must match the directory alias. If you choose not to associate an existing directory with your organization, then we create a new WorkMail directory for you. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_new_organization.html">Adding an organization</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>You can associate multiple email domains with an organization, then choose your default email domain from the WorkMail console. You can also associate a domain that is managed in an Amazon Route 53 public hosted zone. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> and <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/default_domain.html">Choosing the default domain</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>Optionally, you can use a customer managed key from AWS Key Management Service (AWS KMS) to encrypt email for your organization. If you don\'t associate an AWS KMS key, WorkMail creates a default, AWS managed key for you.</p>',
      operationId: 'CreateOrganization',
    },
  })
