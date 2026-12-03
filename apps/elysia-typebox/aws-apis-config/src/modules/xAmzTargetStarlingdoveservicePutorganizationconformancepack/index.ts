import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ConformancePackInputParameterSchema,
  ConformancePackInputParametersSchema,
  DeliveryS3BucketSchema,
  DeliveryS3KeyPrefixSchema,
  ExcludedAccountsSchema,
  InsufficientPermissionsExceptionSchema,
  MaxNumberOfOrganizationConformancePacksExceededExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationAllFeaturesNotEnabledExceptionSchema,
  OrganizationConformancePackNameSchema,
  OrganizationConformancePackTemplateValidationExceptionSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  PutOrganizationConformancePackRequestSchema,
  PutOrganizationConformancePackResponseSchema,
  ResourceInUseExceptionSchema,
  StringWithCharLimit256Schema,
  TemplateBodySchema,
  TemplateS3UriSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutorganizationconformancepackModel } from './model'

export const xAmzTargetStarlingdoveservicePutorganizationconformancepack = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ConformancePackInputParameter: ConformancePackInputParameterSchema,
    ConformancePackInputParameters: ConformancePackInputParametersSchema,
    DeliveryS3Bucket: DeliveryS3BucketSchema,
    DeliveryS3KeyPrefix: DeliveryS3KeyPrefixSchema,
    ExcludedAccounts: ExcludedAccountsSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    MaxNumberOfOrganizationConformancePacksExceededException:
      MaxNumberOfOrganizationConformancePacksExceededExceptionSchema,
    NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationAllFeaturesNotEnabledException: OrganizationAllFeaturesNotEnabledExceptionSchema,
    OrganizationConformancePackName: OrganizationConformancePackNameSchema,
    OrganizationConformancePackTemplateValidationException:
      OrganizationConformancePackTemplateValidationExceptionSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    PutOrganizationConformancePackRequest: PutOrganizationConformancePackRequestSchema,
    PutOrganizationConformancePackResponse: PutOrganizationConformancePackResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
    TemplateBody: TemplateBodySchema,
    TemplateS3Uri: TemplateS3UriSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveservicePutorganizationconformancepackModel.PutOrganizationConformancePackHeaders,
      body: 'PutOrganizationConformancePackRequest',
      response: {
        200: 'PutOrganizationConformancePackResponse',
        480: 'MaxNumberOfOrganizationConformancePacksExceededException',
        481: 'ResourceInUseException',
        482: 'ValidationException',
        483: 'OrganizationAccessDeniedException',
        484: 'InsufficientPermissionsException',
        485: 'OrganizationConformancePackTemplateValidationException',
        486: 'OrganizationAllFeaturesNotEnabledException',
        487: 'NoAvailableOrganizationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>Only a management account and a delegated administrator can call this API. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added. An organization can have up to 3 delegated administrators.</p> <p>This API enables organization service access for <code>config-multiaccountsetup.amazonaws.com</code> through the <code>EnableAWSServiceAccess</code> action and creates a service-linked role <code>AWSServiceRoleForConfigMultiAccountSetup</code> in the management or delegated administrator account of your organization. The service-linked role is created only when the role does not exist in the caller account. To use this API with delegated administrator, register a delegated administrator by calling Amazon Web Services Organization <code>register-delegate-admin</code> for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <note> <p>Prerequisite: Ensure you call <code>EnableAllFeatures</code> API to enable all features in an organization.</p> <p>You must specify either the <code>TemplateS3Uri</code> or the <code>TemplateBody</code> parameter, but not both. If you provide both Config uses the <code>TemplateS3Uri</code> parameter and ignores the <code>TemplateBody</code> parameter.</p> <p>Config sets the state of a conformance pack to CREATE_IN_PROGRESS and UPDATE_IN_PROGRESS until the conformance pack is created or updated. You cannot update a conformance pack while it is in this state.</p> </note>',
        operationId: 'PutOrganizationConformancePack',
      },
    },
  )
