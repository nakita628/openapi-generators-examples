import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ConformancePackInputParameterSchema,
  ConformancePackInputParametersSchema,
  CosmosPageLimitSchema,
  DateSchema,
  DeliveryS3BucketSchema,
  DeliveryS3KeyPrefixSchema,
  DescribeOrganizationConformancePacksRequestSchema,
  DescribeOrganizationConformancePacksResponseSchema,
  ExcludedAccountsSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConformancePackSchema,
  OrganizationConformancePackNameSchema,
  OrganizationConformancePackNamesSchema,
  OrganizationConformancePacksSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  StringSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeorganizationconformancepacksModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeorganizationconformancepacks = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ConformancePackInputParameter: ConformancePackInputParameterSchema,
    ConformancePackInputParameters: ConformancePackInputParametersSchema,
    CosmosPageLimit: CosmosPageLimitSchema,
    Date: DateSchema,
    DeliveryS3Bucket: DeliveryS3BucketSchema,
    DeliveryS3KeyPrefix: DeliveryS3KeyPrefixSchema,
    DescribeOrganizationConformancePacksRequest: DescribeOrganizationConformancePacksRequestSchema,
    DescribeOrganizationConformancePacksResponse:
      DescribeOrganizationConformancePacksResponseSchema,
    ExcludedAccounts: ExcludedAccountsSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NoSuchOrganizationConformancePackException: NoSuchOrganizationConformancePackExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConformancePack: OrganizationConformancePackSchema,
    OrganizationConformancePackName: OrganizationConformancePackNameSchema,
    OrganizationConformancePackNames: OrganizationConformancePackNamesSchema,
    OrganizationConformancePacks: OrganizationConformancePacksSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    String: StringSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeorganizationconformancepacksModel.DescribeOrganizationConformancePacksQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeorganizationconformancepacksModel.DescribeOrganizationConformancePacksHeaders,
      body: 'DescribeOrganizationConformancePacksRequest',
      response: {
        200: 'DescribeOrganizationConformancePacksResponse',
        480: 'NoSuchOrganizationConformancePackException',
        481: 'InvalidNextTokenException',
        482: 'InvalidLimitException',
        483: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns a list of organization conformance packs. </p> <note> <p>When you specify the limit and the next token, you receive a paginated response. </p> <p>Limit and next token are not applicable if you specify organization conformance packs names. They are only applicable, when you request all the organization conformance packs. </p> <p> <i>For accounts within an organzation</i> </p> <p>If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The <code>DescribeOrganizationConfigRules</code> and <code>DescribeOrganizationConformancePacks</code> APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.</p> </note>",
        operationId: 'DescribeOrganizationConformancePacks',
      },
    },
  )
