import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CancelIngestionResponseSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceExistsExceptionSchema,
  InternalFailureExceptionSchema,
  CreateAccountCustomizationResponseSchema,
  ArnSchema,
  TagSchema,
  ConflictExceptionSchema,
  ResourceUnavailableExceptionSchema,
  StringSchema,
  PreconditionNotMetExceptionSchema,
  CreateAnalysisResponseSchema,
  StringParameterListSchema,
  IntegerParameterListSchema,
  DecimalParameterListSchema,
  DateTimeParameterListSchema,
  ResourcePermissionSchema,
  AnalysisSourceTemplateSchema,
  DataSetIdentifierDeclarationListSchema,
  SheetDefinitionListSchema,
  CalculatedFieldsSchema,
  ParameterDeclarationListSchema,
  FilterGroupListSchema,
  ColumnConfigurationListSchema,
  AnalysisDefaultsSchema,
  UnsupportedUserEditionExceptionSchema,
  LimitExceededExceptionSchema,
  CreateDashboardResponseSchema,
  DashboardSourceTemplateSchema,
  AdHocFilteringOptionSchema,
  ExportToCSVOptionSchema,
  SheetControlsOptionSchema,
  DashboardVisualPublishOptionsSchema,
  SheetLayoutElementMaximizationOptionSchema,
  VisualMenuOptionSchema,
  VisualAxisSortOptionSchema,
  ExportWithHiddenFieldsOptionSchema,
  DataPointDrillUpDownOptionSchema,
  DataPointMenuLabelOptionSchema,
  DataPointTooltipOptionSchema,
  CreateDataSetResponseSchema,
  PhysicalTableSchema,
  LogicalTableSchema,
  ColumnGroupSchema,
  FieldFolderSchema,
  NamespaceSchema,
  RowLevelPermissionPolicySchema,
  RowLevelPermissionFormatVersionSchema,
  StatusSchema,
  RowLevelPermissionTagRuleListSchema,
  RowLevelPermissionTagRuleConfigurationListSchema,
  ColumnLevelPermissionRuleSchema,
  BooleanSchema,
  CreateDataSourceResponseSchema,
  AmazonElasticsearchParametersSchema,
  AthenaParametersSchema,
  AuroraParametersSchema,
  AuroraPostgreSqlParametersSchema,
  AwsIotAnalyticsParametersSchema,
  JiraParametersSchema,
  MariaDbParametersSchema,
  MySqlParametersSchema,
  OracleParametersSchema,
  PostgreSqlParametersSchema,
  PrestoParametersSchema,
  RdsParametersSchema,
  RedshiftParametersSchema,
  S3ParametersSchema,
  ServiceNowParametersSchema,
  SnowflakeParametersSchema,
  SparkParametersSchema,
  SqlServerParametersSchema,
  TeradataParametersSchema,
  TwitterParametersSchema,
  AmazonOpenSearchParametersSchema,
  ExasolParametersSchema,
  DatabricksParametersSchema,
  CredentialPairSchema,
  CopySourceArnSchema,
  SecretArnSchema,
  CreateFolderResponseSchema,
  CreateFolderMembershipResponseSchema,
  CreateGroupResponseSchema,
  CreateGroupMembershipResponseSchema,
  CreateIAMPolicyAssignmentResponseSchema,
  IdentityNameListSchema,
  ConcurrentUpdatingExceptionSchema,
  CreateIngestionResponseSchema,
  CreateNamespaceResponseSchema,
  CreateRefreshScheduleResponseSchema,
  RefreshFrequencySchema,
  TimestampSchema,
  IngestionTypeSchema,
  CreateTemplateResponseSchema,
  TemplateSourceAnalysisSchema,
  TemplateSourceTemplateSchema,
  DataSetConfigurationListSchema,
  CreateTemplateAliasResponseSchema,
  CreateThemeResponseSchema,
  DataColorPaletteSchema,
  UIColorPaletteSchema,
  SheetStyleSchema,
  TypographySchema,
  CreateThemeAliasResponseSchema,
  DeleteAccountCustomizationResponseSchema,
  DeleteAnalysisResponseSchema,
  DeleteDashboardResponseSchema,
  DeleteDataSetResponseSchema,
  DeleteDataSetRefreshPropertiesResponseSchema,
  DeleteDataSourceResponseSchema,
  DeleteFolderResponseSchema,
  DeleteFolderMembershipResponseSchema,
  DeleteGroupResponseSchema,
  DeleteGroupMembershipResponseSchema,
  DeleteIAMPolicyAssignmentResponseSchema,
  DeleteNamespaceResponseSchema,
  DeleteRefreshScheduleResponseSchema,
  DeleteTemplateResponseSchema,
  DeleteTemplateAliasResponseSchema,
  DeleteThemeResponseSchema,
  DeleteThemeAliasResponseSchema,
  DeleteUserResponseSchema,
  DeleteUserByPrincipalIdResponseSchema,
  DescribeAccountCustomizationResponseSchema,
  DescribeAccountSettingsResponseSchema,
  DescribeAnalysisResponseSchema,
  DescribeAnalysisDefinitionResponseSchema,
  DescribeAnalysisPermissionsResponseSchema,
  DescribeDashboardResponseSchema,
  DescribeDashboardDefinitionResponseSchema,
  DescribeDashboardPermissionsResponseSchema,
  DescribeDataSetResponseSchema,
  DescribeDataSetPermissionsResponseSchema,
  DescribeDataSetRefreshPropertiesResponseSchema,
  DescribeDataSourceResponseSchema,
  DescribeDataSourcePermissionsResponseSchema,
  DescribeFolderResponseSchema,
  DescribeFolderPermissionsResponseSchema,
  DescribeFolderResolvedPermissionsResponseSchema,
  DescribeGroupResponseSchema,
  DescribeGroupMembershipResponseSchema,
  DescribeIAMPolicyAssignmentResponseSchema,
  InvalidNextTokenExceptionSchema,
  DescribeIngestionResponseSchema,
  DescribeIpRestrictionResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeRefreshScheduleResponseSchema,
  DescribeTemplateResponseSchema,
  DescribeTemplateAliasResponseSchema,
  DescribeTemplateDefinitionResponseSchema,
  DescribeTemplatePermissionsResponseSchema,
  DescribeThemeResponseSchema,
  DescribeThemeAliasResponseSchema,
  DescribeThemePermissionsResponseSchema,
  DescribeUserResponseSchema,
  GenerateEmbedUrlForAnonymousUserResponseSchema,
  SessionTagSchema,
  AnonymousUserDashboardEmbeddingConfigurationSchema,
  AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
  AnonymousUserQSearchBarEmbeddingConfigurationSchema,
  SessionLifetimeInMinutesInvalidExceptionSchema,
  UnsupportedPricingPlanExceptionSchema,
  GenerateEmbedUrlForRegisteredUserResponseSchema,
  RegisteredUserDashboardEmbeddingConfigurationSchema,
  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
  QuickSightUserNotFoundExceptionSchema,
  GetDashboardEmbedUrlResponseSchema,
  ShortRestrictiveResourceIdSchema,
  DomainNotWhitelistedExceptionSchema,
  IdentityTypeNotSupportedExceptionSchema,
  GetSessionEmbedUrlResponseSchema,
  ListAnalysesResponseSchema,
  ListDashboardVersionsResponseSchema,
  ListDashboardsResponseSchema,
  ListDataSetsResponseSchema,
  ListDataSourcesResponseSchema,
  ListFolderMembersResponseSchema,
  ListFoldersResponseSchema,
  ListGroupMembershipsResponseSchema,
  ListGroupsResponseSchema,
  ListIAMPolicyAssignmentsResponseSchema,
  ListIAMPolicyAssignmentsForUserResponseSchema,
  ListIngestionsResponseSchema,
  ListNamespacesResponseSchema,
  ListRefreshSchedulesResponseSchema,
  ListTemplateAliasesResponseSchema,
  ListTemplateVersionsResponseSchema,
  ListTemplatesResponseSchema,
  ListThemeAliasesResponseSchema,
  ListThemeVersionsResponseSchema,
  ListThemesResponseSchema,
  ListUserGroupsResponseSchema,
  ListUsersResponseSchema,
  PutDataSetRefreshPropertiesResponseSchema,
  RefreshConfigurationSchema,
  RegisterUserResponseSchema,
  RestoreAnalysisResponseSchema,
  SearchAnalysesResponseSchema,
  AnalysisSearchFilterSchema,
  SearchDashboardsResponseSchema,
  DashboardSearchFilterSchema,
  SearchDataSetsResponseSchema,
  DataSetSearchFilterSchema,
  SearchDataSourcesResponseSchema,
  DataSourceSearchFilterSchema,
  SearchFoldersResponseSchema,
  FolderSearchFilterSchema,
  InvalidRequestExceptionSchema,
  SearchGroupsResponseSchema,
  GroupSearchFilterSchema,
  UpdateAccountCustomizationResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateAnalysisResponseSchema,
  UpdateAnalysisPermissionsResponseSchema,
  UpdateDashboardResponseSchema,
  UpdateDashboardPermissionsResponseSchema,
  UpdateDashboardPublishedVersionResponseSchema,
  UpdateDataSetResponseSchema,
  UpdateDataSetPermissionsResponseSchema,
  UpdateDataSourceResponseSchema,
  UpdateDataSourcePermissionsResponseSchema,
  UpdateFolderResponseSchema,
  UpdateFolderPermissionsResponseSchema,
  UpdateGroupResponseSchema,
  UpdateIAMPolicyAssignmentResponseSchema,
  UpdateIpRestrictionResponseSchema,
  IpRestrictionRuleDescriptionSchema,
  UpdatePublicSharingSettingsResponseSchema,
  UpdateRefreshScheduleResponseSchema,
  UpdateTemplateResponseSchema,
  UpdateTemplateAliasResponseSchema,
  UpdateTemplatePermissionsResponseSchema,
  UpdateThemeResponseSchema,
  UpdateThemeAliasResponseSchema,
  UpdateThemePermissionsResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    describeRoute({
      operationId: 'DescribeIngestion',
      description: 'Describes a SPICE ingestion.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeIngestionResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
        IngestionId: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    describeRoute({
      operationId: 'CreateIngestion',
      description:
        '<p>Creates and starts a new SPICE ingestion for a dataset. You can manually refresh datasets in an Enterprise edition account 32 times in a 24-hour period. You can manually refresh datasets in a Standard edition account 8 times in a 24-hour period. Each 24-hour period is measured starting 24 hours before the current date and time.</p> <p>Any ingestions operating on tagged datasets inherit the same tags automatically for use in access control. For an example, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/iam-ec2-resource-tags/">How do I create an IAM policy to control access to Amazon EC2 resources using tags?</a> in the Amazon Web Services Knowledge Center. Tags are visible on the tagged dataset, but not on the ingestion resource.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateIngestionResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        DataSetId: z.string(),
        IngestionId: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(128),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        IngestionType: z
          .enum(['INCREMENTAL_REFRESH', 'FULL_REFRESH'])
          .meta({
            description:
              'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    describeRoute({
      operationId: 'CancelIngestion',
      description: 'Cancels an ongoing ingestion of data into SPICE.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CancelIngestionResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
        IngestionId: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/customizations',
    describeRoute({
      operationId: 'DescribeAccountCustomization',
      description:
        '<p>Describes the customizations associated with the provided Amazon Web Services account and Amazon Amazon QuickSight namespace in an Amazon Web Services Region. The Amazon QuickSight console evaluates which customizations to apply by running this API operation with the <code>Resolved</code> flag included. </p> <p>To determine what customizations display when you run this command, it can help to visualize the relationship of the entities involved. </p> <ul> <li> <p> <code>Amazon Web Services account</code> - The Amazon Web Services account exists at the top of the hierarchy. It has the potential to use all of the Amazon Web Services Regions and Amazon Web Services Services. When you subscribe to Amazon QuickSight, you choose one Amazon Web Services Region to use as your home Region. That\'s where your free SPICE capacity is located. You can use Amazon QuickSight in any supported Amazon Web Services Region. </p> </li> <li> <p> <code>Amazon Web Services Region</code> - In each Amazon Web Services Region where you sign in to Amazon QuickSight at least once, Amazon QuickSight acts as a separate instance of the same service. If you have a user directory, it resides in us-east-1, which is the US East (N. Virginia). Generally speaking, these users have access to Amazon QuickSight in any Amazon Web Services Region, unless they are constrained to a namespace. </p> <p>To run the command in a different Amazon Web Services Region, you change your Region settings. If you\'re using the CLI, you can use one of the following options:</p> <ul> <li> <p>Use <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html">command line options</a>. </p> </li> <li> <p>Use <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-profiles.html">named profiles</a>. </p> </li> <li> <p>Run <code>aws configure</code> to change your default Amazon Web Services Region. Use Enter to key the same settings for your keys. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html">Configuring the CLI</a>.</p> </li> </ul> </li> <li> <p> <code>Namespace</code> - A QuickSight namespace is a partition that contains users and assets (data sources, datasets, dashboards, and so on). To access assets that are in a specific namespace, users and groups must also be part of the same namespace. People who share a namespace are completely isolated from users and assets in other namespaces, even if they are in the same Amazon Web Services account and Amazon Web Services Region.</p> </li> <li> <p> <code>Applied customizations</code> - Within an Amazon Web Services Region, a set of Amazon QuickSight customizations can apply to an Amazon Web Services account or to a namespace. Settings that you apply to a namespace override settings that you apply to an Amazon Web Services account. All settings are isolated to a single Amazon Web Services Region. To apply them in other Amazon Web Services Regions, run the <code>CreateAccountCustomization</code> command in each Amazon Web Services Region where you want to apply the same customizations. </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAccountCustomizationResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
        resolved: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/customizations',
    describeRoute({
      operationId: 'UpdateAccountCustomization',
      description:
        '<p>Updates Amazon QuickSight customizations for the current Amazon Web Services Region. Currently, the only customization that you can use is a theme.</p> <p>You can use customizations for your Amazon Web Services account or, if you specify a namespace, for a Amazon QuickSight namespace instead. Customizations that apply to a namespace override customizations that apply to an Amazon Web Services account. To find out which customizations apply, use the <code>DescribeAccountCustomization</code> API operation. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateAccountCustomizationResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AccountCustomization: z
          .object({
            DefaultTheme: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The default theme for this Amazon QuickSight subscription.',
                  }),
              )
              .exactOptional(),
            DefaultEmailCustomizationTemplate: z
              .intersection(
                ArnSchema,
                z.any().meta({ description: 'The default email customization template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/customizations',
    describeRoute({
      operationId: 'CreateAccountCustomization',
      description:
        '<p>Creates Amazon QuickSight customizations for the current Amazon Web Services Region. Currently, you can add a custom default theme by using the <code>CreateAccountCustomization</code> or <code>UpdateAccountCustomization</code> API operation. To further customize Amazon QuickSight by removing Amazon QuickSight sample assets and videos for all new users, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-quicksight.html">Customizing Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> </p> <p>You can create customizations for your Amazon Web Services account or, if you specify a namespace, for a QuickSight namespace instead. Customizations that apply to a namespace always override customizations that apply to an Amazon Web Services account. To find out which customizations apply, use the <code>DescribeAccountCustomization</code> API operation.</p> <p>Before you use the <code>CreateAccountCustomization</code> API operation to add a theme as the namespace default, make sure that you first share the theme with the namespace. If you don\'t share it with the namespace, the theme isn\'t visible to your users even if you make it the default theme. To check if the theme is shared, view the current permissions by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeThemePermissions.html">DescribeThemePermissions</a> </code> API operation. To share the theme, grant permissions by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateThemePermissions.html">UpdateThemePermissions</a> </code> API operation. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateAccountCustomizationResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AccountCustomization: z
          .object({
            DefaultTheme: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The default theme for this Amazon QuickSight subscription.',
                  }),
              )
              .exactOptional(),
            DefaultEmailCustomizationTemplate: z
              .intersection(
                ArnSchema,
                z.any().meta({ description: 'The default email customization template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({ description: 'A list of the tags that you want to attach to this resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/customizations',
    describeRoute({
      operationId: 'DeleteAccountCustomization',
      description:
        'Deletes all Amazon QuickSight customizations in this Amazon Web Services Region for the specified Amazon Web Services account and Amazon QuickSight namespace.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteAccountCustomizationResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    describeRoute({
      operationId: 'DescribeAnalysis',
      description: 'Provides a summary of the metadata for an analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeAnalysisResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    describeRoute({
      operationId: 'UpdateAnalysis',
      description: 'Updates an analysis in Amazon QuickSight',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAnalysisResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
          }),
        Parameters: z
          .object({
            StringParameters: z
              .intersection(
                StringParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of string.' }),
              )
              .exactOptional(),
            IntegerParameters: z
              .intersection(
                IntegerParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of integer.' }),
              )
              .exactOptional(),
            DecimalParameters: z
              .intersection(
                DecimalParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of decimal.' }),
              )
              .exactOptional(),
            DateTimeParameters: z
              .intersection(
                DateTimeParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of date-time.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: "A list of Amazon QuickSight parameters and the list's override values.",
          })
          .exactOptional(),
        SourceEntity: z
          .object({
            SourceTemplate: z
              .intersection(
                AnalysisSourceTemplateSchema,
                z
                  .any()
                  .meta({
                    description: 'The source template for the source entity of the analysis.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The source entity of an analysis.' })
          .exactOptional(),
        ThemeArn: z
          .string()
          .meta({
            description:
              "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
          })
          .exactOptional(),
        Definition: z
          .object({
            DataSetIdentifierDeclarations: z
              .intersection(
                DataSetIdentifierDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                  }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the analysis.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The definition of an analysis.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    describeRoute({
      operationId: 'CreateAnalysis',
      description:
        'Creates an analysis in Amazon QuickSight. Analyses can be created either from a template or from an <code>AnalysisDefinition</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateAnalysisResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
          }),
        Parameters: z
          .object({
            StringParameters: z
              .intersection(
                StringParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of string.' }),
              )
              .exactOptional(),
            IntegerParameters: z
              .intersection(
                IntegerParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of integer.' }),
              )
              .exactOptional(),
            DecimalParameters: z
              .intersection(
                DecimalParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of decimal.' }),
              )
              .exactOptional(),
            DateTimeParameters: z
              .intersection(
                DateTimeParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of date-time.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: "A list of Amazon QuickSight parameters and the list's override values.",
          })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
          })
          .exactOptional(),
        SourceEntity: z
          .object({
            SourceTemplate: z
              .intersection(
                AnalysisSourceTemplateSchema,
                z
                  .any()
                  .meta({
                    description: 'The source template for the source entity of the analysis.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The source entity of an analysis.' })
          .exactOptional(),
        ThemeArn: z
          .string()
          .meta({
            description:
              "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
          })
          .exactOptional(),
        Definition: z
          .object({
            DataSetIdentifierDeclarations: z
              .intersection(
                DataSetIdentifierDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                  }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the analysis.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The definition of an analysis.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    describeRoute({
      operationId: 'DeleteAnalysis',
      description:
        "<p>Deletes an analysis from Amazon QuickSight. You can optionally include a recovery window during which you can restore the analysis. If you don't specify a recovery window value, the operation defaults to 30 days. Amazon QuickSight attaches a <code>DeletionTime</code> stamp to the response that specifies the end of the recovery window. At the end of the recovery window, Amazon QuickSight deletes the analysis permanently.</p> <p>At any time before recovery window ends, you can use the <code>RestoreAnalysis</code> API operation to remove the <code>DeletionTime</code> stamp and cancel the deletion of the analysis. The analysis remains visible in the API until it's deleted, so you can describe it but you can't make a template from it.</p> <p>An analysis that's scheduled for deletion isn't accessible in the Amazon QuickSight console. To access it in the console, restore it. Deleting an analysis doesn't delete the dashboards that you publish from it.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteAnalysisResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'recovery-window-in-days': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(7).max(30),
          )
          .exactOptional(),
        'force-delete-without-recovery': z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    describeRoute({
      operationId: 'DescribeDashboard',
      description: 'Provides a summary for a dashboard.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeDashboardResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'alias-name': z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    describeRoute({
      operationId: 'UpdateDashboard',
      description:
        '<p>Updates a dashboard in an Amazon Web Services account.</p> <note> <p>Updating a Dashboard creates a new dashboard version but does not immediately publish the new version. You can update the published version of a dashboard by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateDashboardPublishedVersion.html">UpdateDashboardPublishedVersion</a> </code> API operation.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDashboardResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The display name of the dashboard.' }),
        SourceEntity: z
          .object({
            SourceTemplate: z
              .intersection(
                DashboardSourceTemplateSchema,
                z.any().meta({ description: 'Source template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Dashboard source entity.' })
          .exactOptional(),
        Parameters: z
          .object({
            StringParameters: z
              .intersection(
                StringParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of string.' }),
              )
              .exactOptional(),
            IntegerParameters: z
              .intersection(
                IntegerParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of integer.' }),
              )
              .exactOptional(),
            DecimalParameters: z
              .intersection(
                DecimalParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of decimal.' }),
              )
              .exactOptional(),
            DateTimeParameters: z
              .intersection(
                DateTimeParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of date-time.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: "A list of Amazon QuickSight parameters and the list's override values.",
          })
          .exactOptional(),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description: 'A description for the first version of the dashboard being created.',
          })
          .exactOptional(),
        DashboardPublishOptions: z
          .object({
            AdHocFilteringOption: z
              .intersection(
                AdHocFilteringOptionSchema,
                z.any().meta({ description: 'Ad hoc (one-time) filtering option.' }),
              )
              .exactOptional(),
            ExportToCSVOption: z
              .intersection(
                ExportToCSVOptionSchema,
                z.any().meta({ description: 'Export to .csv option.' }),
              )
              .exactOptional(),
            SheetControlsOption: z
              .intersection(
                SheetControlsOptionSchema,
                z.any().meta({ description: 'Sheet controls option.' }),
              )
              .exactOptional(),
            VisualPublishOptions: z
              .intersection(
                DashboardVisualPublishOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SheetLayoutElementMaximizationOption: z
              .intersection(
                SheetLayoutElementMaximizationOptionSchema,
                z
                  .any()
                  .meta({ description: 'The sheet layout maximization options of a dashbaord.' }),
              )
              .exactOptional(),
            VisualMenuOption: z
              .intersection(
                VisualMenuOptionSchema,
                z.any().meta({ description: 'The menu options of a visual in a dashboard.' }),
              )
              .exactOptional(),
            VisualAxisSortOption: z
              .intersection(
                VisualAxisSortOptionSchema,
                z.any().meta({ description: 'The axis sort options of a dashboard.' }),
              )
              .exactOptional(),
            ExportWithHiddenFieldsOption: z
              .intersection(
                ExportWithHiddenFieldsOptionSchema,
                z
                  .any()
                  .meta({
                    description: 'Determines if hidden fields are exported with a dashboard.',
                  }),
              )
              .exactOptional(),
            DataPointDrillUpDownOption: z
              .intersection(
                DataPointDrillUpDownOptionSchema,
                z
                  .any()
                  .meta({ description: 'The drill-down options of data points in a dashboard.' }),
              )
              .exactOptional(),
            DataPointMenuLabelOption: z
              .intersection(
                DataPointMenuLabelOptionSchema,
                z.any().meta({ description: 'The data point menu label options of a dashboard.' }),
              )
              .exactOptional(),
            DataPointTooltipOption: z
              .intersection(
                DataPointTooltipOptionSchema,
                z.any().meta({ description: 'The data point tool tip options of a dashboard.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Dashboard publish options.' })
          .exactOptional(),
        ThemeArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
          })
          .exactOptional(),
        Definition: z
          .object({
            DataSetIdentifierDeclarations: z
              .intersection(
                DataSetIdentifierDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z.any().meta({ description: 'An array of sheet definitions for a dashboard.' }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the dashboard.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The contents of a dashboard.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    describeRoute({
      operationId: 'CreateDashboard',
      description:
        '<p>Creates a dashboard from either a template or directly with a <code>DashboardDefinition</code>. To first create a template, see the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation.</p> <p>A dashboard is an entity in Amazon QuickSight that identifies Amazon QuickSight reports, created from analyses. You can share Amazon QuickSight dashboards. With the right permissions, you can create scheduled email reports from them. If you have the correct permissions, you can create a dashboard from a template that exists in a different Amazon Web Services account.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDashboardResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The display name of the dashboard.' }),
        Parameters: z
          .object({
            StringParameters: z
              .intersection(
                StringParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of string.' }),
              )
              .exactOptional(),
            IntegerParameters: z
              .intersection(
                IntegerParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of integer.' }),
              )
              .exactOptional(),
            DecimalParameters: z
              .intersection(
                DecimalParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of decimal.' }),
              )
              .exactOptional(),
            DateTimeParameters: z
              .intersection(
                DateTimeParameterListSchema,
                z.any().meta({ description: 'The parameters that have a data type of date-time.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: "A list of Amazon QuickSight parameters and the list's override values.",
          })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
          })
          .exactOptional(),
        SourceEntity: z
          .object({
            SourceTemplate: z
              .intersection(
                DashboardSourceTemplateSchema,
                z.any().meta({ description: 'Source template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Dashboard source entity.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
          })
          .exactOptional(),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description: 'A description for the first version of the dashboard being created.',
          })
          .exactOptional(),
        DashboardPublishOptions: z
          .object({
            AdHocFilteringOption: z
              .intersection(
                AdHocFilteringOptionSchema,
                z.any().meta({ description: 'Ad hoc (one-time) filtering option.' }),
              )
              .exactOptional(),
            ExportToCSVOption: z
              .intersection(
                ExportToCSVOptionSchema,
                z.any().meta({ description: 'Export to .csv option.' }),
              )
              .exactOptional(),
            SheetControlsOption: z
              .intersection(
                SheetControlsOptionSchema,
                z.any().meta({ description: 'Sheet controls option.' }),
              )
              .exactOptional(),
            VisualPublishOptions: z
              .intersection(
                DashboardVisualPublishOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SheetLayoutElementMaximizationOption: z
              .intersection(
                SheetLayoutElementMaximizationOptionSchema,
                z
                  .any()
                  .meta({ description: 'The sheet layout maximization options of a dashbaord.' }),
              )
              .exactOptional(),
            VisualMenuOption: z
              .intersection(
                VisualMenuOptionSchema,
                z.any().meta({ description: 'The menu options of a visual in a dashboard.' }),
              )
              .exactOptional(),
            VisualAxisSortOption: z
              .intersection(
                VisualAxisSortOptionSchema,
                z.any().meta({ description: 'The axis sort options of a dashboard.' }),
              )
              .exactOptional(),
            ExportWithHiddenFieldsOption: z
              .intersection(
                ExportWithHiddenFieldsOptionSchema,
                z
                  .any()
                  .meta({
                    description: 'Determines if hidden fields are exported with a dashboard.',
                  }),
              )
              .exactOptional(),
            DataPointDrillUpDownOption: z
              .intersection(
                DataPointDrillUpDownOptionSchema,
                z
                  .any()
                  .meta({ description: 'The drill-down options of data points in a dashboard.' }),
              )
              .exactOptional(),
            DataPointMenuLabelOption: z
              .intersection(
                DataPointMenuLabelOptionSchema,
                z.any().meta({ description: 'The data point menu label options of a dashboard.' }),
              )
              .exactOptional(),
            DataPointTooltipOption: z
              .intersection(
                DataPointTooltipOptionSchema,
                z.any().meta({ description: 'The data point tool tip options of a dashboard.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Dashboard publish options.' })
          .exactOptional(),
        ThemeArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
          })
          .exactOptional(),
        Definition: z
          .object({
            DataSetIdentifierDeclarations: z
              .intersection(
                DataSetIdentifierDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z.any().meta({ description: 'An array of sheet definitions for a dashboard.' }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the dashboard.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The contents of a dashboard.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    describeRoute({
      operationId: 'DeleteDashboard',
      description: 'Deletes a dashboard.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDashboardResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets',
    describeRoute({
      operationId: 'ListDataSets',
      description:
        '<p>Lists all of the datasets belonging to the current Amazon Web Services account in an Amazon Web Services Region.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/*</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDataSetsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets',
    describeRoute({
      operationId: 'CreateDataSet',
      description:
        "Creates a dataset. This operation doesn't support datasets that include uploaded files as a source.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDataSetResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '487': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DataSetId: z
          .string()
          .meta({
            description:
              'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
        Name: z.string().min(1).max(128).meta({ description: 'The display name for the dataset.' }),
        PhysicalTableMap: z
          .record(z.string(), PhysicalTableSchema)
          .meta({
            description:
              'Declares the physical tables that are available in the underlying data sources.',
          }),
        LogicalTableMap: z
          .record(z.string(), LogicalTableSchema)
          .meta({
            description:
              'Configures the combination and transformation of the data from the physical tables.',
          })
          .exactOptional(),
        ImportMode: z
          .enum(['SPICE', 'DIRECT_QUERY'])
          .meta({ description: 'Indicates whether you want to import the data into SPICE.' }),
        ColumnGroups: z
          .array(ColumnGroupSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          })
          .exactOptional(),
        FieldFolders: z
          .record(z.string(), FieldFolderSchema)
          .meta({
            description: 'The folder that contains fields and nested subfolders for your dataset.',
          })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'A list of resource permissions on the dataset.' })
          .exactOptional(),
        RowLevelPermissionDataSet: z
          .object({
            Namespace: z
              .intersection(
                NamespaceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The namespace associated with the dataset that contains permissions for RLS.',
                  }),
              )
              .exactOptional(),
            Arn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                  }),
              )
              .exactOptional(),
            PermissionPolicy: z
              .intersection(
                RowLevelPermissionPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                  }),
              )
              .exactOptional(),
            FormatVersion: z
              .intersection(
                RowLevelPermissionFormatVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                  }),
              )
              .exactOptional(),
            Status: z
              .intersection(
                StatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
          })
          .exactOptional(),
        RowLevelPermissionTagConfiguration: z
          .object({
            Status: z
              .intersection(
                StatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                  }),
              )
              .exactOptional(),
            TagRules: z
              .intersection(
                RowLevelPermissionTagRuleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                  }),
              )
              .exactOptional(),
            TagRuleConfigurations: z
              .intersection(
                RowLevelPermissionTagRuleConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The configuration of tags on a dataset to set row-level security. ',
          })
          .exactOptional(),
        ColumnLevelPermissionRules: z
          .array(ColumnLevelPermissionRuleSchema)
          .min(1)
          .meta({
            description:
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
          })
          .exactOptional(),
        DataSetUsageConfiguration: z
          .object({
            DisableUseAsDirectQuerySource: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                  }),
              )
              .exactOptional(),
            DisableUseAsImportedSource: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources',
    describeRoute({
      operationId: 'ListDataSources',
      description:
        'Lists data sources in current Amazon Web Services Region that belong to this Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDataSourcesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources',
    describeRoute({
      operationId: 'CreateDataSource',
      description: 'Creates a data source.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDataSourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DataSourceId: z
          .string()
          .meta({
            description:
              'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
          }),
        Name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'A display name for the data source.' }),
        Type: z
          .enum([
            'ADOBE_ANALYTICS',
            'AMAZON_ELASTICSEARCH',
            'ATHENA',
            'AURORA',
            'AURORA_POSTGRESQL',
            'AWS_IOT_ANALYTICS',
            'GITHUB',
            'JIRA',
            'MARIADB',
            'MYSQL',
            'ORACLE',
            'POSTGRESQL',
            'PRESTO',
            'REDSHIFT',
            'S3',
            'SALESFORCE',
            'SERVICENOW',
            'SNOWFLAKE',
            'SPARK',
            'SQLSERVER',
            'TERADATA',
            'TWITTER',
            'TIMESTREAM',
            'AMAZON_OPENSEARCH',
            'EXASOL',
            'DATABRICKS',
          ])
          .meta({
            description:
              '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
          }),
        DataSourceParameters: z
          .object({
            AmazonElasticsearchParameters: z
              .intersection(
                AmazonElasticsearchParametersSchema,
                z.any().meta({ description: 'The parameters for OpenSearch.' }),
              )
              .exactOptional(),
            AthenaParameters: z
              .intersection(
                AthenaParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Athena.' }),
              )
              .exactOptional(),
            AuroraParameters: z
              .intersection(
                AuroraParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Aurora MySQL.' }),
              )
              .exactOptional(),
            AuroraPostgreSqlParameters: z
              .intersection(
                AuroraPostgreSqlParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Aurora.' }),
              )
              .exactOptional(),
            AwsIotAnalyticsParameters: z
              .intersection(
                AwsIotAnalyticsParametersSchema,
                z.any().meta({ description: 'The parameters for IoT Analytics.' }),
              )
              .exactOptional(),
            JiraParameters: z
              .intersection(
                JiraParametersSchema,
                z.any().meta({ description: 'The parameters for Jira.' }),
              )
              .exactOptional(),
            MariaDbParameters: z
              .intersection(
                MariaDbParametersSchema,
                z.any().meta({ description: 'The parameters for MariaDB.' }),
              )
              .exactOptional(),
            MySqlParameters: z
              .intersection(
                MySqlParametersSchema,
                z.any().meta({ description: 'The parameters for MySQL.' }),
              )
              .exactOptional(),
            OracleParameters: z
              .intersection(
                OracleParametersSchema,
                z.any().meta({ description: 'The parameters for Oracle.' }),
              )
              .exactOptional(),
            PostgreSqlParameters: z
              .intersection(
                PostgreSqlParametersSchema,
                z.any().meta({ description: 'The parameters for PostgreSQL.' }),
              )
              .exactOptional(),
            PrestoParameters: z
              .intersection(
                PrestoParametersSchema,
                z.any().meta({ description: 'The parameters for Presto.' }),
              )
              .exactOptional(),
            RdsParameters: z
              .intersection(
                RdsParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon RDS.' }),
              )
              .exactOptional(),
            RedshiftParameters: z
              .intersection(
                RedshiftParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Redshift.' }),
              )
              .exactOptional(),
            S3Parameters: z
              .intersection(
                S3ParametersSchema,
                z.any().meta({ description: 'The parameters for S3.' }),
              )
              .exactOptional(),
            ServiceNowParameters: z
              .intersection(
                ServiceNowParametersSchema,
                z.any().meta({ description: 'The parameters for ServiceNow.' }),
              )
              .exactOptional(),
            SnowflakeParameters: z
              .intersection(
                SnowflakeParametersSchema,
                z.any().meta({ description: 'The parameters for Snowflake.' }),
              )
              .exactOptional(),
            SparkParameters: z
              .intersection(
                SparkParametersSchema,
                z.any().meta({ description: 'The parameters for Spark.' }),
              )
              .exactOptional(),
            SqlServerParameters: z
              .intersection(
                SqlServerParametersSchema,
                z.any().meta({ description: 'The parameters for SQL Server.' }),
              )
              .exactOptional(),
            TeradataParameters: z
              .intersection(
                TeradataParametersSchema,
                z.any().meta({ description: 'The parameters for Teradata.' }),
              )
              .exactOptional(),
            TwitterParameters: z
              .intersection(
                TwitterParametersSchema,
                z.any().meta({ description: 'The parameters for Twitter.' }),
              )
              .exactOptional(),
            AmazonOpenSearchParameters: z
              .intersection(
                AmazonOpenSearchParametersSchema,
                z.any().meta({ description: 'The parameters for OpenSearch.' }),
              )
              .exactOptional(),
            ExasolParameters: z
              .intersection(
                ExasolParametersSchema,
                z.any().meta({ description: 'The parameters for Exasol.' }),
              )
              .exactOptional(),
            DatabricksParameters: z
              .intersection(
                DatabricksParametersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The required parameters that are needed to connect to a Databricks data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          })
          .exactOptional(),
        Credentials: z
          .object({
            CredentialPair: z
              .intersection(
                CredentialPairSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                  }),
              )
              .exactOptional(),
            CopySourceArn: z
              .intersection(
                CopySourceArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                  }),
              )
              .exactOptional(),
            SecretArn: z
              .intersection(
                SecretArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'A list of resource permissions on the data source.' })
          .exactOptional(),
        VpcConnectionProperties: z
          .object({
            VpcConnectionArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) for the VPC connection.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'VPC connection properties.' })
          .exactOptional(),
        SslProperties: z
          .object({
            DisableSsl: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'A Boolean option to control whether SSL should be disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId',
    describeRoute({
      operationId: 'DescribeFolder',
      description: 'Describes a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeFolderResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId',
    describeRoute({
      operationId: 'UpdateFolder',
      description: 'Updates the name of a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateFolderResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z.string().min(1).max(200).meta({ description: 'The name of the folder.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/folders/:FolderId',
    describeRoute({
      operationId: 'CreateFolder',
      description: 'Creates an empty shared folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFolderResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '487': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The name of the folder.' })
          .exactOptional(),
        FolderType: z
          .literal('SHARED')
          .meta({
            description:
              'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
          })
          .exactOptional(),
        ParentFolderArn: z
          .string()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
          })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Tags for the folder.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId',
    describeRoute({
      operationId: 'DeleteFolder',
      description: 'Deletes an empty folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteFolderResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    describeRoute({
      operationId: 'CreateFolderMembership',
      description: 'Adds an asset, such as a dashboard, analysis, or dataset into a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateFolderMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
        MemberId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
        MemberType: z.enum(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    describeRoute({
      operationId: 'DeleteFolderMembership',
      description: 'Removes an asset, such as a dashboard, analysis, or dataset, from a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteFolderMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
        MemberId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
        MemberType: z.enum(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    describeRoute({
      operationId: 'ListGroups',
      description: 'Lists all user groups in Amazon QuickSight. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListGroupsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    describeRoute({
      operationId: 'CreateGroup',
      description:
        '<p>Use the <code>CreateGroup</code> operation to create a group in Amazon QuickSight. You can create up to 10,000 groups in a namespace. If you want to create more than 10,000 groups in a namespace, contact AWS Support.</p> <p>The permissions resource is <code>arn:aws:quicksight:&lt;your-region&gt;:<i>&lt;relevant-aws-account-id&gt;</i>:group/default/<i>&lt;group-name&gt;</i> </code>.</p> <p>The response is a group object.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateGroupResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '488': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .meta({ description: 'A name for the group that you want to create.' }),
        Description: z
          .string()
          .min(1)
          .max(512)
          .meta({ description: 'A description for the group that you want to create.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    describeRoute({
      operationId: 'DescribeGroupMembership',
      description:
        'Use the <code>DescribeGroupMembership</code> operation to determine if a user is a member of the specified group. If the user exists and is a member of the specified group, an associated <code>GroupMember</code> object is returned.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeGroupMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        MemberName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(256),
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    describeRoute({
      operationId: 'CreateGroupMembership',
      description: 'Adds an Amazon QuickSight user to an Amazon QuickSight group. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateGroupMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        MemberName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(256),
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    describeRoute({
      operationId: 'DeleteGroupMembership',
      description:
        'Removes a user from a group so that the user is no longer a member of the group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteGroupMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        MemberName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(256),
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/',
    describeRoute({
      operationId: 'CreateIAMPolicyAssignment',
      description:
        'Creates an assignment with one specified IAM policy, identified by its Amazon Resource Name (ARN). This policy assignment is attached to the specified groups or users of Amazon QuickSight. Assignment names are unique per Amazon Web Services account. To avoid overwriting rules in other namespaces, use assignment names that are unique.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateIAMPolicyAssignmentResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdatingExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AssignmentName: z
          .string()
          .regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .min(1)
          .meta({
            description:
              'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
          }),
        AssignmentStatus: z
          .enum(['ENABLED', 'DRAFT', 'DISABLED'])
          .meta({
            description:
              "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
          }),
        PolicyArn: z
          .string()
          .meta({
            description:
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
          })
          .exactOptional(),
        Identities: z
          .record(z.string(), IdentityNameListSchema)
          .meta({
            description:
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId',
    describeRoute({
      operationId: 'CreateNamespace',
      description:
        "<p>(Enterprise edition only) Creates a new namespace for you to use with Amazon QuickSight.</p> <p>A namespace allows you to isolate the Amazon QuickSight users and groups that are registered for that namespace. Users that access the namespace can share assets only with other users or groups in the same namespace. They can't see users and groups in other namespaces. You can create a namespace after your Amazon Web Services account is subscribed to Amazon QuickSight. The namespace must be unique within the Amazon Web Services account. By default, there is a limit of 100 namespaces per Amazon Web Services account. To increase your limit, create a ticket with Amazon Web Services Support. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateNamespaceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '489': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .meta({ description: 'The name that you want to use to describe the new namespace.' }),
        IdentityStore: z
          .literal('QUICKSIGHT')
          .meta({
            description:
              'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              "The tags that you want to associate with the namespace that you're creating.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    describeRoute({
      operationId: 'ListRefreshSchedules',
      description:
        'Lists the refresh schedules of a dataset. Each dataset can have up to 5 schedules. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListRefreshSchedulesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    describeRoute({
      operationId: 'UpdateRefreshSchedule',
      description: 'Updates a refresh schedule for a dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateRefreshScheduleResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Schedule: z
          .object({
            ScheduleId: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'An identifier for the refresh schedule.' }),
              )
              .exactOptional(),
            ScheduleFrequency: z
              .intersection(
                RefreshFrequencySchema,
                z.any().meta({ description: 'The frequency for the refresh schedule.' }),
              )
              .exactOptional(),
            StartAfterDateTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  }),
              )
              .exactOptional(),
            RefreshType: z
              .intersection(
                IngestionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            Arn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) for the refresh schedule.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The refresh schedule of a dataset.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    describeRoute({
      operationId: 'CreateRefreshSchedule',
      description:
        'Creates a refresh schedule for a dataset. You can create up to 5 different schedules for a single dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateRefreshScheduleResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Schedule: z
          .object({
            ScheduleId: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'An identifier for the refresh schedule.' }),
              )
              .exactOptional(),
            ScheduleFrequency: z
              .intersection(
                RefreshFrequencySchema,
                z.any().meta({ description: 'The frequency for the refresh schedule.' }),
              )
              .exactOptional(),
            StartAfterDateTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  }),
              )
              .exactOptional(),
            RefreshType: z
              .intersection(
                IngestionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            Arn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) for the refresh schedule.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The refresh schedule of a dataset.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    describeRoute({
      operationId: 'DescribeTemplate',
      description: "Describes a template's metadata.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'alias-name': z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    describeRoute({
      operationId: 'UpdateTemplate',
      description:
        'Updates a template from an existing Amazon QuickSight analysis or another template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        SourceEntity: z
          .object({
            SourceAnalysis: z
              .intersection(
                TemplateSourceAnalysisSchema,
                z
                  .any()
                  .meta({ description: 'The source analysis, if it is based on an analysis.' }),
              )
              .exactOptional(),
            SourceTemplate: z
              .intersection(
                TemplateSourceTemplateSchema,
                z
                  .any()
                  .meta({ description: 'The source template, if it is based on an template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The source entity of the template.' })
          .exactOptional(),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The name for the template.' })
          .exactOptional(),
        Definition: z
          .object({
            DataSetConfigurations: z
              .intersection(
                DataSetConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z.any().meta({ description: 'An array of sheet definitions for a template.' }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the template.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The detailed definition of a template.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    describeRoute({
      operationId: 'CreateTemplate',
      description:
        '<p>Creates a template either from a <code>TemplateDefinition</code> or from an existing Amazon QuickSight analysis or template. You can use the resulting template to create additional dashboards, templates, or analyses.</p> <p>A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create s dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with the analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'A display name for the template.' })
          .exactOptional(),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'A list of resource permissions to be set on the template. ' })
          .exactOptional(),
        SourceEntity: z
          .object({
            SourceAnalysis: z
              .intersection(
                TemplateSourceAnalysisSchema,
                z
                  .any()
                  .meta({ description: 'The source analysis, if it is based on an analysis.' }),
              )
              .exactOptional(),
            SourceTemplate: z
              .intersection(
                TemplateSourceTemplateSchema,
                z
                  .any()
                  .meta({ description: 'The source template, if it is based on an template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The source entity of the template.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          })
          .exactOptional(),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
          })
          .exactOptional(),
        Definition: z
          .object({
            DataSetConfigurations: z
              .intersection(
                DataSetConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                  }),
              )
              .exactOptional(),
            Sheets: z
              .intersection(
                SheetDefinitionListSchema,
                z.any().meta({ description: 'An array of sheet definitions for a template.' }),
              )
              .exactOptional(),
            CalculatedFields: z
              .intersection(
                CalculatedFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of calculated field definitions for the template.',
                  }),
              )
              .exactOptional(),
            ParameterDeclarations: z
              .intersection(
                ParameterDeclarationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                  }),
              )
              .exactOptional(),
            FilterGroups: z
              .intersection(
                FilterGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                  }),
              )
              .exactOptional(),
            ColumnConfigurations: z
              .intersection(
                ColumnConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                  }),
              )
              .exactOptional(),
            AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
          })
          .meta({ description: 'The detailed definition of a template.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    describeRoute({
      operationId: 'DeleteTemplate',
      description: 'Deletes a template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    describeRoute({
      operationId: 'DescribeTemplateAlias',
      description: 'Describes the template alias for a template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeTemplateAliasResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    describeRoute({
      operationId: 'UpdateTemplateAlias',
      description: 'Updates the template alias of a template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateTemplateAliasResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        TemplateVersionNumber: z
          .int()
          .min(1)
          .meta({ description: 'The version number of the template.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    describeRoute({
      operationId: 'CreateTemplateAlias',
      description: 'Creates a template alias for a template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateTemplateAliasResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        TemplateVersionNumber: z
          .int()
          .min(1)
          .meta({ description: 'The version number of the template.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    describeRoute({
      operationId: 'DeleteTemplateAlias',
      description:
        'Deletes the item that the specified template alias points to. If you provide a specific alias, you delete the version of the template that the alias points to.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteTemplateAliasResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    describeRoute({
      operationId: 'DescribeTheme',
      description: 'Describes a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeThemeResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z.string().regex(/^(aws|[0-9]{12})$/),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'alias-name': z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    describeRoute({
      operationId: 'UpdateTheme',
      description: 'Updates a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateThemeResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The name for the theme.' })
          .exactOptional(),
        BaseThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512)
          .meta({
            description:
              'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          }),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
          })
          .exactOptional(),
        Configuration: z
          .object({
            DataColorPalette: z
              .intersection(
                DataColorPaletteSchema,
                z.any().meta({ description: 'Color properties that apply to chart data colors.' }),
              )
              .exactOptional(),
            UIColorPalette: z
              .intersection(
                UIColorPaletteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                  }),
              )
              .exactOptional(),
            Sheet: z
              .intersection(
                SheetStyleSchema,
                z.any().meta({ description: 'Display options related to sheets.' }),
              )
              .exactOptional(),
            Typography: TypographySchema.exactOptional(),
          })
          .meta({
            description:
              'The theme configuration. This configuration contains all of the display properties for a theme.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    describeRoute({
      operationId: 'CreateTheme',
      description:
        '<p>Creates a theme.</p> <p>A <i>theme</i> is set of configuration options for color and layout. Themes apply to analyses and dashboards. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateThemeResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z.string().min(1).max(2048).meta({ description: 'A display name for the theme.' }),
        BaseThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512)
          .meta({
            description:
              'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
          }),
        VersionDescription: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
          })
          .exactOptional(),
        Configuration: z
          .object({
            DataColorPalette: z
              .intersection(
                DataColorPaletteSchema,
                z.any().meta({ description: 'Color properties that apply to chart data colors.' }),
              )
              .exactOptional(),
            UIColorPalette: z
              .intersection(
                UIColorPaletteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                  }),
              )
              .exactOptional(),
            Sheet: z
              .intersection(
                SheetStyleSchema,
                z.any().meta({ description: 'Display options related to sheets.' }),
              )
              .exactOptional(),
            Typography: TypographySchema.exactOptional(),
          })
          .meta({
            description:
              'The theme configuration. This configuration contains all of the display properties for a theme.',
          }),
        Permissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description: 'A valid grouping of resource permissions to apply to the new theme. ',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    describeRoute({
      operationId: 'DeleteTheme',
      description: 'Deletes a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteThemeResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    describeRoute({
      operationId: 'DescribeThemeAlias',
      description: 'Describes the alias for a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeThemeAliasResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    describeRoute({
      operationId: 'UpdateThemeAlias',
      description: 'Updates an alias of a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateThemeAliasResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ThemeVersionNumber: z
          .int()
          .min(1)
          .meta({
            description: 'The version number of the theme that the alias should reference.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    describeRoute({
      operationId: 'CreateThemeAlias',
      description: 'Creates a theme alias for a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateThemeAliasResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ThemeVersionNumber: z
          .int()
          .min(1)
          .meta({ description: 'The version number of the theme.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    describeRoute({
      operationId: 'DeleteThemeAlias',
      description:
        'Deletes the version of the theme that the specified theme alias points to. If you provide a specific alias, you delete the version of the theme that the alias points to.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteThemeAliasResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        AliasName: z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    describeRoute({
      operationId: 'DescribeDataSet',
      description:
        "Describes a dataset. This operation doesn't support datasets that include uploaded files as a source.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeDataSetResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    describeRoute({
      operationId: 'UpdateDataSet',
      description:
        "Updates a dataset. This operation doesn't support datasets that include uploaded files as a source. Partial updates are not supported by this operation.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDataSetResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z.string().min(1).max(128).meta({ description: 'The display name for the dataset.' }),
        PhysicalTableMap: z
          .record(z.string(), PhysicalTableSchema)
          .meta({
            description:
              'Declares the physical tables that are available in the underlying data sources.',
          }),
        LogicalTableMap: z
          .record(z.string(), LogicalTableSchema)
          .meta({
            description:
              'Configures the combination and transformation of the data from the physical tables.',
          })
          .exactOptional(),
        ImportMode: z
          .enum(['SPICE', 'DIRECT_QUERY'])
          .meta({ description: 'Indicates whether you want to import the data into SPICE.' }),
        ColumnGroups: z
          .array(ColumnGroupSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          })
          .exactOptional(),
        FieldFolders: z
          .record(z.string(), FieldFolderSchema)
          .meta({
            description: 'The folder that contains fields and nested subfolders for your dataset.',
          })
          .exactOptional(),
        RowLevelPermissionDataSet: z
          .object({
            Namespace: z
              .intersection(
                NamespaceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The namespace associated with the dataset that contains permissions for RLS.',
                  }),
              )
              .exactOptional(),
            Arn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                  }),
              )
              .exactOptional(),
            PermissionPolicy: z
              .intersection(
                RowLevelPermissionPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                  }),
              )
              .exactOptional(),
            FormatVersion: z
              .intersection(
                RowLevelPermissionFormatVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                  }),
              )
              .exactOptional(),
            Status: z
              .intersection(
                StatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
          })
          .exactOptional(),
        RowLevelPermissionTagConfiguration: z
          .object({
            Status: z
              .intersection(
                StatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                  }),
              )
              .exactOptional(),
            TagRules: z
              .intersection(
                RowLevelPermissionTagRuleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                  }),
              )
              .exactOptional(),
            TagRuleConfigurations: z
              .intersection(
                RowLevelPermissionTagRuleConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The configuration of tags on a dataset to set row-level security. ',
          })
          .exactOptional(),
        ColumnLevelPermissionRules: z
          .array(ColumnLevelPermissionRuleSchema)
          .min(1)
          .meta({
            description:
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          })
          .exactOptional(),
        DataSetUsageConfiguration: z
          .object({
            DisableUseAsDirectQuerySource: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                  }),
              )
              .exactOptional(),
            DisableUseAsImportedSource: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    describeRoute({
      operationId: 'DeleteDataSet',
      description: 'Deletes a dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDataSetResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    describeRoute({
      operationId: 'DescribeDataSetRefreshProperties',
      description: 'Describes the refresh properties of a dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeDataSetRefreshPropertiesResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    describeRoute({
      operationId: 'PutDataSetRefreshProperties',
      description: 'Creates or updates the dataset refresh properties for the dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutDataSetRefreshPropertiesResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DataSetRefreshProperties: z
          .object({
            RefreshConfiguration: z
              .intersection(
                RefreshConfigurationSchema,
                z.any().meta({ description: 'The refresh configuration for a dataset.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The refresh properties of a dataset.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    describeRoute({
      operationId: 'DeleteDataSetRefreshProperties',
      description: 'Deletes the dataset refresh properties of the dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteDataSetRefreshPropertiesResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    describeRoute({
      operationId: 'DescribeDataSource',
      description: 'Describes a data source.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeDataSourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    describeRoute({
      operationId: 'UpdateDataSource',
      description: 'Updates a data source.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDataSourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'A display name for the data source.' }),
        DataSourceParameters: z
          .object({
            AmazonElasticsearchParameters: z
              .intersection(
                AmazonElasticsearchParametersSchema,
                z.any().meta({ description: 'The parameters for OpenSearch.' }),
              )
              .exactOptional(),
            AthenaParameters: z
              .intersection(
                AthenaParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Athena.' }),
              )
              .exactOptional(),
            AuroraParameters: z
              .intersection(
                AuroraParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Aurora MySQL.' }),
              )
              .exactOptional(),
            AuroraPostgreSqlParameters: z
              .intersection(
                AuroraPostgreSqlParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Aurora.' }),
              )
              .exactOptional(),
            AwsIotAnalyticsParameters: z
              .intersection(
                AwsIotAnalyticsParametersSchema,
                z.any().meta({ description: 'The parameters for IoT Analytics.' }),
              )
              .exactOptional(),
            JiraParameters: z
              .intersection(
                JiraParametersSchema,
                z.any().meta({ description: 'The parameters for Jira.' }),
              )
              .exactOptional(),
            MariaDbParameters: z
              .intersection(
                MariaDbParametersSchema,
                z.any().meta({ description: 'The parameters for MariaDB.' }),
              )
              .exactOptional(),
            MySqlParameters: z
              .intersection(
                MySqlParametersSchema,
                z.any().meta({ description: 'The parameters for MySQL.' }),
              )
              .exactOptional(),
            OracleParameters: z
              .intersection(
                OracleParametersSchema,
                z.any().meta({ description: 'The parameters for Oracle.' }),
              )
              .exactOptional(),
            PostgreSqlParameters: z
              .intersection(
                PostgreSqlParametersSchema,
                z.any().meta({ description: 'The parameters for PostgreSQL.' }),
              )
              .exactOptional(),
            PrestoParameters: z
              .intersection(
                PrestoParametersSchema,
                z.any().meta({ description: 'The parameters for Presto.' }),
              )
              .exactOptional(),
            RdsParameters: z
              .intersection(
                RdsParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon RDS.' }),
              )
              .exactOptional(),
            RedshiftParameters: z
              .intersection(
                RedshiftParametersSchema,
                z.any().meta({ description: 'The parameters for Amazon Redshift.' }),
              )
              .exactOptional(),
            S3Parameters: z
              .intersection(
                S3ParametersSchema,
                z.any().meta({ description: 'The parameters for S3.' }),
              )
              .exactOptional(),
            ServiceNowParameters: z
              .intersection(
                ServiceNowParametersSchema,
                z.any().meta({ description: 'The parameters for ServiceNow.' }),
              )
              .exactOptional(),
            SnowflakeParameters: z
              .intersection(
                SnowflakeParametersSchema,
                z.any().meta({ description: 'The parameters for Snowflake.' }),
              )
              .exactOptional(),
            SparkParameters: z
              .intersection(
                SparkParametersSchema,
                z.any().meta({ description: 'The parameters for Spark.' }),
              )
              .exactOptional(),
            SqlServerParameters: z
              .intersection(
                SqlServerParametersSchema,
                z.any().meta({ description: 'The parameters for SQL Server.' }),
              )
              .exactOptional(),
            TeradataParameters: z
              .intersection(
                TeradataParametersSchema,
                z.any().meta({ description: 'The parameters for Teradata.' }),
              )
              .exactOptional(),
            TwitterParameters: z
              .intersection(
                TwitterParametersSchema,
                z.any().meta({ description: 'The parameters for Twitter.' }),
              )
              .exactOptional(),
            AmazonOpenSearchParameters: z
              .intersection(
                AmazonOpenSearchParametersSchema,
                z.any().meta({ description: 'The parameters for OpenSearch.' }),
              )
              .exactOptional(),
            ExasolParameters: z
              .intersection(
                ExasolParametersSchema,
                z.any().meta({ description: 'The parameters for Exasol.' }),
              )
              .exactOptional(),
            DatabricksParameters: z
              .intersection(
                DatabricksParametersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The required parameters that are needed to connect to a Databricks data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          })
          .exactOptional(),
        Credentials: z
          .object({
            CredentialPair: z
              .intersection(
                CredentialPairSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                  }),
              )
              .exactOptional(),
            CopySourceArn: z
              .intersection(
                CopySourceArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                  }),
              )
              .exactOptional(),
            SecretArn: z
              .intersection(
                SecretArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          })
          .exactOptional(),
        VpcConnectionProperties: z
          .object({
            VpcConnectionArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) for the VPC connection.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'VPC connection properties.' })
          .exactOptional(),
        SslProperties: z
          .object({
            DisableSsl: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'A Boolean option to control whether SSL should be disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    describeRoute({
      operationId: 'DeleteDataSource',
      description:
        'Deletes the data source permanently. This operation breaks all the datasets that reference the deleted data source.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDataSourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    describeRoute({
      operationId: 'DescribeGroup',
      description:
        "Returns an Amazon QuickSight group's description and Amazon Resource Name (ARN). ",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeGroupResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    describeRoute({
      operationId: 'UpdateGroup',
      description: 'Changes a group description. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateGroupResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Description: z
          .string()
          .min(1)
          .max(512)
          .meta({ description: 'The description for the group that you want to update.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    describeRoute({
      operationId: 'DeleteGroup',
      description: 'Removes a user group from Amazon QuickSight. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteGroupResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespace/:Namespace/iam-policy-assignments/:AssignmentName',
    describeRoute({
      operationId: 'DeleteIAMPolicyAssignment',
      description: 'Deletes an existing IAM policy assignment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteIAMPolicyAssignmentResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdatingExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AssignmentName: z
          .string()
          .regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .min(1),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    describeRoute({
      operationId: 'DescribeNamespace',
      description: 'Describes the current namespace.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeNamespaceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    describeRoute({
      operationId: 'DeleteNamespace',
      description:
        'Deletes a namespace and the users and groups that are associated with the namespace. This is an asynchronous process. Assets including dashboards, analyses, datasets and data sources are not deleted. To delete these assets, you use the API operations for the relevant asset. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteNamespaceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    describeRoute({
      operationId: 'DescribeRefreshSchedule',
      description: 'Provides a summary of a refresh schedule.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeRefreshScheduleResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
        ScheduleId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    describeRoute({
      operationId: 'DeleteRefreshSchedule',
      description: 'Deletes a refresh schedule from a dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteRefreshScheduleResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ScheduleId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    describeRoute({
      operationId: 'DescribeUser',
      description: 'Returns information about a user, given the user name. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeUserResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    describeRoute({
      operationId: 'UpdateUser',
      description: 'Updates an Amazon QuickSight user.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateUserResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Email: z
          .string()
          .meta({ description: 'The email address of the user that you want to update.' }),
        Role: z
          .enum(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'])
          .meta({
            description:
              '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
          }),
        CustomPermissionsName: z
          .string()
          .regex(/^[a-zA-Z0-9+=,.@_-]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
          })
          .exactOptional(),
        UnapplyCustomPermissions: z
          .boolean()
          .meta({
            description:
              "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
          })
          .exactOptional(),
        ExternalLoginFederationProviderType: z
          .string()
          .meta({
            description:
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
          })
          .exactOptional(),
        CustomFederationProviderUrl: z
          .string()
          .meta({
            description:
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
          })
          .exactOptional(),
        ExternalLoginId: z
          .string()
          .meta({ description: 'The identity ID for a user in the external login provider.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    describeRoute({
      operationId: 'DeleteUser',
      description:
        "Deletes the Amazon QuickSight user that is associated with the identity of the IAM user or role that's making the call. The IAM user isn't deleted as a result of this call. ",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteUserResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/user-principals/:PrincipalId',
    describeRoute({
      operationId: 'DeleteUserByPrincipalId',
      description: 'Deletes a user identified by its principal ID. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteUserByPrincipalIdResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        PrincipalId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/settings',
    describeRoute({
      operationId: 'DescribeAccountSettings',
      description:
        'Describes the settings that were used when your Amazon QuickSight subscription was first created in this Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAccountSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/settings',
    describeRoute({
      operationId: 'UpdateAccountSettings',
      description: 'Updates the Amazon QuickSight settings in your Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateAccountSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DefaultNamespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .meta({
            description:
              'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
          }),
        NotificationEmail: z
          .string()
          .meta({
            description:
              'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
          })
          .exactOptional(),
        TerminationProtectionEnabled: z
          .boolean()
          .meta({
            description:
              "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/definition',
    describeRoute({
      operationId: 'DescribeAnalysisDefinition',
      description:
        '<p>Provides a detailed description of the definition of an analysis.</p> <note> <p>If you do not need to know details about the content of an Analysis, for instance if you are trying to check the status of a recently created or updated Analysis, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeAnalysis.html"> <code>DescribeAnalysis</code> </a> instead. </p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAnalysisDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    describeRoute({
      operationId: 'DescribeAnalysisPermissions',
      description: 'Provides the read and write permissions for an analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAnalysisPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    describeRoute({
      operationId: 'UpdateAnalysisPermissions',
      description: 'Updates the read and write permissions for an analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateAnalysisPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({
            description:
              'A structure that describes the permissions to add and the principal to add them to.',
          })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({
            description:
              'A structure that describes the permissions to remove and the principal to remove them from.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/definition',
    describeRoute({
      operationId: 'DescribeDashboardDefinition',
      description:
        '<p>Provides a detailed description of the definition of a dashboard.</p> <note> <p>If you do not need to know details about the content of a dashboard, for instance if you are trying to check the status of a recently created or updated dashboard, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeDashboard.html"> <code>DescribeDashboard</code> </a> instead. </p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeDashboardDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'alias-name': z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    describeRoute({
      operationId: 'DescribeDashboardPermissions',
      description: 'Describes read and write permissions for a dashboard.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeDashboardPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    describeRoute({
      operationId: 'UpdateDashboardPermissions',
      description: 'Updates read and write permissions on a dashboard.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDashboardPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'The permissions that you want to grant on this resource.' })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'The permissions that you want to revoke from this resource.' })
          .exactOptional(),
        GrantLinkPermissions: z
          .array(ResourcePermissionSchema)
          .max(2)
          .meta({ description: 'Grants link permissions to all users in a defined namespace.' })
          .exactOptional(),
        RevokeLinkPermissions: z
          .array(ResourcePermissionSchema)
          .max(2)
          .meta({ description: 'Revokes link permissions from all users in a defined namespace.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    describeRoute({
      operationId: 'DescribeDataSetPermissions',
      description:
        '<p>Describes the permissions on a dataset.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/data-set-id</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeDataSetPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    describeRoute({
      operationId: 'UpdateDataSetPermissions',
      description:
        '<p>Updates the permissions on a dataset.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/data-set-id</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDataSetPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'The resource permissions that you want to grant to the dataset.' })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description: 'The resource permissions that you want to revoke from the dataset.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    describeRoute({
      operationId: 'DescribeDataSourcePermissions',
      description: 'Describes the resource permissions for a data source.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeDataSourcePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    describeRoute({
      operationId: 'UpdateDataSourcePermissions',
      description: 'Updates the permissions to a data source.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDataSourcePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description:
              'A list of resource permissions that you want to grant on the data source.',
          })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({
            description:
              'A list of resource permissions that you want to revoke on the data source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    describeRoute({
      operationId: 'DescribeFolderPermissions',
      description: 'Describes permissions for a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeFolderPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    describeRoute({
      operationId: 'UpdateFolderPermissions',
      description: 'Updates permissions of a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateFolderPermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'The permissions that you want to grant on a resource.' })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .min(1)
          .max(64)
          .meta({ description: 'The permissions that you want to revoke from a resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/resolved-permissions',
    describeRoute({
      operationId: 'DescribeFolderResolvedPermissions',
      description:
        'Describes the folder resolved permissions. Permissions consists of both folder direct permissions and the inherited permissions from the ancestor folders.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeFolderResolvedPermissionsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    describeRoute({
      operationId: 'DescribeIAMPolicyAssignment',
      description:
        'Describes an existing IAM policy assignment, as specified by the assignment name.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeIAMPolicyAssignmentResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AssignmentName: z
          .string()
          .regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .min(1),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    describeRoute({
      operationId: 'UpdateIAMPolicyAssignment',
      description:
        'Updates an existing IAM policy assignment. This operation updates only the optional parameter or parameters that are specified in the request. This overwrites all of the users included in <code>Identities</code>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateIAMPolicyAssignmentResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdatingExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AssignmentName: z
          .string()
          .regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .min(1),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AssignmentStatus: z
          .enum(['ENABLED', 'DRAFT', 'DISABLED'])
          .meta({
            description:
              "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
          })
          .exactOptional(),
        PolicyArn: z
          .string()
          .meta({
            description:
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
          })
          .exactOptional(),
        Identities: z
          .record(z.string(), IdentityNameListSchema)
          .meta({
            description:
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/ip-restriction',
    describeRoute({
      operationId: 'DescribeIpRestriction',
      description: 'Provides a summary and status of IP rules.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeIpRestrictionResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/ip-restriction',
    describeRoute({
      operationId: 'UpdateIpRestriction',
      description:
        'Updates the content and status of IP rules. To use this operation, you need to provide the entire map of rules. You can use the <code>DescribeIpRestriction</code> operation to get the current rule map.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateIpRestrictionResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        IpRestrictionRuleMap: z
          .record(z.string(), IpRestrictionRuleDescriptionSchema)
          .meta({
            description:
              'A map that describes the updated IP rules with CIDR ranges and descriptions.',
          })
          .exactOptional(),
        Enabled: z
          .boolean()
          .meta({ description: 'A value that specifies whether IP rules are turned on.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/definition',
    describeRoute({
      operationId: 'DescribeTemplateDefinition',
      description:
        '<p>Provides a detailed description of the definition of a template.</p> <note> <p>If you do not need to know details about the content of a template, for instance if you are trying to check the status of a recently created or updated template, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeTemplate.html"> <code>DescribeTemplate</code> </a> instead. </p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeTemplateDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'version-number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'alias-name': z
          .string()
          .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    describeRoute({
      operationId: 'DescribeTemplatePermissions',
      description: 'Describes read and write permissions on a template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeTemplatePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    describeRoute({
      operationId: 'UpdateTemplatePermissions',
      description: 'Updates the resource permissions for a template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateTemplatePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'A list of resource permissions to be granted on the template. ' })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'A list of resource permissions to be revoked from the template. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    describeRoute({
      operationId: 'DescribeThemePermissions',
      description: 'Describes the read and write permissions for a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeThemePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    describeRoute({
      operationId: 'UpdateThemePermissions',
      description:
        '<p>Updates the resource permissions for a theme. Permissions apply to the action to grant or revoke permissions on, for example <code>"quicksight:DescribeTheme"</code>.</p> <p>Theme permissions apply in groupings. Valid groupings include the following for the three levels of permissions, which are user, owner, or no permissions: </p> <ul> <li> <p>User</p> <ul> <li> <p> <code>"quicksight:DescribeTheme"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeAliases"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeVersions"</code> </p> </li> </ul> </li> <li> <p>Owner</p> <ul> <li> <p> <code>"quicksight:DescribeTheme"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeAliases"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeVersions"</code> </p> </li> <li> <p> <code>"quicksight:DeleteTheme"</code> </p> </li> <li> <p> <code>"quicksight:UpdateTheme"</code> </p> </li> <li> <p> <code>"quicksight:CreateThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:DeleteThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:UpdateThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:UpdateThemePermissions"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemePermissions"</code> </p> </li> </ul> </li> <li> <p>To specify no permissions, omit the permissions list.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateThemePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        GrantPermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'A list of resource permissions to be granted for the theme.' })
          .exactOptional(),
        RevokePermissions: z
          .array(ResourcePermissionSchema)
          .max(100)
          .meta({ description: 'A list of resource permissions to be revoked from the theme.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/anonymous-user',
    describeRoute({
      operationId: 'GenerateEmbedUrlForAnonymousUser',
      description:
        '<p>Generates an embed URL that you can use to embed an Amazon QuickSight dashboard or visual in your website, without having to register any reader users. Before you use this action, make sure that you have configured the dashboards and permissions.</p> <p>The following rules apply to the generated URL:</p> <ul> <li> <p>It contains a temporary bearer token. It is valid for 5 minutes after it is generated. Once redeemed within this period, it cannot be re-used again.</p> </li> <li> <p>The URL validity period should not be confused with the actual session lifetime that can be customized using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForAnonymousUser.html#QS-GenerateEmbedUrlForAnonymousUser-request-SessionLifetimeInMinutes">SessionLifetimeInMinutes</a> </code> parameter. The resulting user session is valid for 15 minutes (minimum) to 10 hours (maximum). The default session duration is 10 hours.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedded Analytics</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GenerateEmbedUrlForAnonymousUserResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(SessionLifetimeInMinutesInvalidExceptionSchema),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': { schema: resolver(UnsupportedPricingPlanExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        SessionLifetimeInMinutes: z
          .int()
          .min(15)
          .max(600)
          .meta({
            description:
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
          })
          .exactOptional(),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .meta({
            description:
              'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
          }),
        SessionTags: z
          .array(SessionTagSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
          })
          .exactOptional(),
        AuthorizedResourceArns: z
          .array(ArnSchema)
          .meta({
            description:
              'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
          }),
        ExperienceConfiguration: z
          .object({
            Dashboard: z
              .intersection(
                AnonymousUserDashboardEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
                  }),
              )
              .exactOptional(),
            DashboardVisual: z
              .intersection(
                AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  }),
              )
              .exactOptional(),
            QSearchBar: z
              .intersection(
                AnonymousUserQSearchBarEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Q search bar that you want to use for anonymous user embedding.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
          }),
        AllowedDomains: z
          .array(StringSchema)
          .meta({
            description:
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/registered-user',
    describeRoute({
      operationId: 'GenerateEmbedUrlForRegisteredUser',
      description:
        '<p>Generates an embed URL that you can use to embed an Amazon QuickSight experience in your website. This action can be used for any type of user registered in an Amazon QuickSight account. Before you use this action, make sure that you have configured the relevant Amazon QuickSight resource and permissions.</p> <p>The following rules apply to the generated URL:</p> <ul> <li> <p>It contains a temporary bearer token. It is valid for 5 minutes after it is generated. Once redeemed within this period, it cannot be re-used again.</p> </li> <li> <p>The URL validity period should not be confused with the actual session lifetime that can be customized using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html#QS-GenerateEmbedUrlForRegisteredUser-request-SessionLifetimeInMinutes">SessionLifetimeInMinutes</a> </code> parameter.</p> <p>The resulting user session is valid for 15 minutes (minimum) to 10 hours (maximum). The default session duration is 10 hours.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedded Analytics</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GenerateEmbedUrlForRegisteredUserResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': { schema: resolver(QuickSightUserNotFoundExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(SessionLifetimeInMinutesInvalidExceptionSchema),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '487': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': { schema: resolver(UnsupportedPricingPlanExceptionSchema) },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        SessionLifetimeInMinutes: z
          .int()
          .min(15)
          .max(600)
          .meta({
            description:
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
          })
          .exactOptional(),
        UserArn: z
          .string()
          .meta({ description: 'The Amazon Resource Name for the registered user.' }),
        ExperienceConfiguration: z
          .object({
            Dashboard: z
              .intersection(
                RegisteredUserDashboardEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration details for providing a dashboard embedding experience.',
                  }),
              )
              .exactOptional(),
            QuickSightConsole: z
              .intersection(
                RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
                  }),
              )
              .exactOptional(),
            QSearchBar: z
              .intersection(
                RegisteredUserQSearchBarEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            DashboardVisual: z
              .intersection(
                RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
          }),
        AllowedDomains: z
          .array(StringSchema)
          .meta({
            description:
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/embed-url#creds-type',
    describeRoute({
      operationId: 'GetDashboardEmbedUrl',
      description:
        '<p>Generates a temporary session URL and authorization code(bearer token) that you can use to embed an Amazon QuickSight read-only dashboard in your website or application. Before you use this command, make sure that you have configured the dashboards and permissions. </p> <p>Currently, you can use <code>GetDashboardEmbedURL</code> only from the server, not from the user\'s browser. The following rules apply to the generated URL:</p> <ul> <li> <p>They must be used together.</p> </li> <li> <p>They can be used one time only.</p> </li> <li> <p>They are valid for 5 minutes after you run this command.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> <li> <p>The resulting user session is valid for 15 minutes (default) up to 10 hours (maximum). You can use the optional <code>SessionLifetimeInMinutes</code> parameter to customize session duration.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-deprecated.html">Embedding Analytics Using GetDashboardEmbedUrl</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDashboardEmbedUrlResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'DomainNotWhitelistedException',
          content: {
            'application/json': { schema: resolver(DomainNotWhitelistedExceptionSchema) },
          },
        },
        '486': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': { schema: resolver(QuickSightUserNotFoundExceptionSchema) },
          },
        },
        '487': {
          description: 'IdentityTypeNotSupportedException',
          content: {
            'application/json': { schema: resolver(IdentityTypeNotSupportedExceptionSchema) },
          },
        },
        '488': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(SessionLifetimeInMinutesInvalidExceptionSchema),
            },
          },
        },
        '489': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '490': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': { schema: resolver(UnsupportedPricingPlanExceptionSchema) },
          },
        },
        '491': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'creds-type': z.enum(['IAM', 'QUICKSIGHT', 'ANONYMOUS']),
        'session-lifetime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(15).max(600),
          )
          .exactOptional(),
        'undo-redo-disabled': z.stringbool().exactOptional(),
        'reset-disabled': z.stringbool().exactOptional(),
        'state-persistence-enabled': z.stringbool().exactOptional(),
        'user-arn': z.string().exactOptional(),
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
        'additional-dashboard-ids': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ShortRestrictiveResourceIdSchema).min(1).max(20),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/session-embed-url',
    describeRoute({
      operationId: 'GetSessionEmbedUrl',
      description:
        '<p>Generates a session URL and authorization code that you can use to embed the Amazon Amazon QuickSight console in your web server code. Use <code>GetSessionEmbedUrl</code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who access an embedded Amazon QuickSight console need belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedding Analytics</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSessionEmbedUrlResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': { schema: resolver(QuickSightUserNotFoundExceptionSchema) },
          },
        },
        '486': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(SessionLifetimeInMinutesInvalidExceptionSchema),
            },
          },
        },
        '487': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'entry-point': z.string().min(1).max(1000).exactOptional(),
        'session-lifetime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(15).max(600),
          )
          .exactOptional(),
        'user-arn': z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses',
    describeRoute({
      operationId: 'ListAnalyses',
      description:
        'Lists Amazon QuickSight analyses that exist in the specified Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListAnalysesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions',
    describeRoute({
      operationId: 'ListDashboardVersions',
      description:
        'Lists all the versions of the dashboards in the Amazon QuickSight subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListDashboardVersionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards',
    describeRoute({
      operationId: 'ListDashboards',
      description: 'Lists dashboards in an Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDashboardsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/members',
    describeRoute({
      operationId: 'ListFolderMembers',
      description:
        'List all assets (<code>DASHBOARD</code>, <code>ANALYSIS</code>, and <code>DATASET</code>) in a folder. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFolderMembersResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        FolderId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(2048),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders',
    describeRoute({
      operationId: 'ListFolders',
      description: 'Lists all folders in an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFoldersResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members',
    describeRoute({
      operationId: 'ListGroupMemberships',
      description: 'Lists member users in a group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListGroupMembershipsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        GroupName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments',
    describeRoute({
      operationId: 'ListIAMPolicyAssignments',
      description: 'Lists IAM policy assignments in the current Amazon QuickSight account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListIAMPolicyAssignmentsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AssignmentStatus: z
          .enum(['ENABLED', 'DRAFT', 'DISABLED'])
          .meta({ description: 'The status of the assignments.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/iam-policy-assignments',
    describeRoute({
      operationId: 'ListIAMPolicyAssignmentsForUser',
      description:
        'Lists all the IAM policy assignments, including the Amazon Resource Names (ARNs) for the IAM policies assigned to the specified user and group or groups that the user belongs to.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListIAMPolicyAssignmentsForUserResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdatingExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions',
    describeRoute({
      operationId: 'ListIngestions',
      description: 'Lists the history of SPICE ingestions for a dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListIngestionsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '485': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces',
    describeRoute({
      operationId: 'ListNamespaces',
      description:
        "Lists the namespaces for the specified Amazon Web Services account. This operation doesn't list deleted namespaces.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListNamespacesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases',
    describeRoute({
      operationId: 'ListTemplateAliases',
      description: 'Lists all the aliases of a template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTemplateAliasesResponseSchema) } },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-result': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/versions',
    describeRoute({
      operationId: 'ListTemplateVersions',
      description:
        'Lists all the versions of the templates in the current Amazon QuickSight account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTemplateVersionsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        TemplateId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates',
    describeRoute({
      operationId: 'ListTemplates',
      description: 'Lists all the templates in the current Amazon QuickSight account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTemplatesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-result': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases',
    describeRoute({
      operationId: 'ListThemeAliases',
      description: 'Lists all the aliases of a theme.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListThemeAliasesResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-result': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/versions',
    describeRoute({
      operationId: 'ListThemeVersions',
      description:
        'Lists all the versions of the themes in the current Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListThemeVersionsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        ThemeId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes',
    describeRoute({
      operationId: 'ListThemes',
      description: 'Lists all the themes in the current Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListThemesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        type: z.enum(['QUICKSIGHT', 'CUSTOM', 'ALL']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/groups',
    describeRoute({
      operationId: 'ListUserGroups',
      description:
        'Lists the Amazon QuickSight groups that an Amazon QuickSight user is a member of.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListUserGroupsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    describeRoute({
      operationId: 'ListUsers',
      description:
        'Returns a list of all of the Amazon QuickSight users belonging to this account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListUsersResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    describeRoute({
      operationId: 'RegisterUser',
      description:
        'Creates an Amazon QuickSight user whose identity is associated with the Identity and Access Management (IAM) identity or role specified in the request. When you register a new user from the Amazon QuickSight API, Amazon QuickSight generates a registration URL. The user accesses this registration URL to create their account. Amazon QuickSight doesn\'t send a registration email to users who are registered from the Amazon QuickSight API. If you want new users to receive a registration email, then add those users in the Amazon QuickSight console. For more information on registering a new user in the Amazon QuickSight console, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/managing-users.html#inviting-users"> Inviting users to access Amazon QuickSight</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RegisterUserResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '488': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        IdentityType: z
          .enum(['IAM', 'QUICKSIGHT'])
          .meta({
            description:
              '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
          }),
        Email: z
          .string()
          .meta({ description: 'The email address of the user that you want to register.' }),
        UserRole: z
          .enum(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'])
          .meta({
            description:
              "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
          }),
        IamArn: z
          .string()
          .meta({
            description:
              'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
          })
          .exactOptional(),
        SessionName: z
          .string()
          .regex(/[\w+=.@-]*/)
          .min(2)
          .max(64)
          .meta({
            description:
              'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
          })
          .exactOptional(),
        UserName: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .meta({
            description:
              'The Amazon QuickSight user name that you want to create for the user you are registering.',
          })
          .exactOptional(),
        CustomPermissionsName: z
          .string()
          .regex(/^[a-zA-Z0-9+=,.@_-]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
          })
          .exactOptional(),
        ExternalLoginFederationProviderType: z
          .string()
          .meta({
            description:
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
          })
          .exactOptional(),
        CustomFederationProviderUrl: z
          .string()
          .meta({
            description:
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
          })
          .exactOptional(),
        ExternalLoginId: z
          .string()
          .meta({ description: 'The identity ID for a user in the external login provider.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/restore/analyses/:AnalysisId',
    describeRoute({
      operationId: 'RestoreAnalysis',
      description: 'Restores an analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RestoreAnalysisResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        AnalysisId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/analyses',
    describeRoute({
      operationId: 'SearchAnalyses',
      description:
        '<p>Searches for analyses that belong to the user specified in the filter.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchAnalysesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(AnalysisSearchFilterSchema)
          .length(1)
          .meta({
            description:
              'The structure for the search filters that you want to apply to your search. ',
          }),
        NextToken: z
          .string()
          .meta({ description: 'A pagination token that can be used in a subsequent request.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to return.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/dashboards',
    describeRoute({
      operationId: 'SearchDashboards',
      description:
        '<p>Searches for dashboards that belong to a user. </p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchDashboardsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(DashboardSearchFilterSchema)
          .length(1)
          .meta({
            description:
              'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
          }),
        NextToken: z
          .string()
          .meta({
            description:
              'The token for the next set of results, or null if there are no more results.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to be returned per request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sets',
    describeRoute({
      operationId: 'SearchDataSets',
      description:
        'Use the <code>SearchDataSets</code> operation to search for datasets that belong to an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchDataSetsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(DataSetSearchFilterSchema)
          .length(1)
          .meta({ description: 'The filters to apply to the search.' }),
        NextToken: z
          .string()
          .meta({ description: 'A pagination token that can be used in a subsequent request.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to be returned per request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sources',
    describeRoute({
      operationId: 'SearchDataSources',
      description:
        'Use the <code>SearchDataSources</code> operation to search for data sources that belong to an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchDataSourcesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(DataSourceSearchFilterSchema)
          .length(1)
          .meta({ description: 'The filters to apply to the search.' }),
        NextToken: z
          .string()
          .meta({ description: 'A pagination token that can be used in a subsequent request.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to be returned per request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/folders',
    describeRoute({
      operationId: 'SearchFolders',
      description: 'Searches the subfolders in a folder.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchFoldersResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '486': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '487': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(FolderSearchFilterSchema)
          .max(100)
          .meta({
            description:
              'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
          }),
        NextToken: z
          .string()
          .meta({
            description:
              'The token for the next set of results, or null if there are no more results.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to be returned per request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups-search',
    describeRoute({
      operationId: 'SearchGroups',
      description:
        'Use the <code>SearchGroups</code> operation to search groups in a specified Amazon QuickSight namespace using the supplied filters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchGroupsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        Namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Filters: z
          .array(GroupSearchFilterSchema)
          .length(1)
          .meta({
            description:
              'The structure for the search filters that you want to apply to your search.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions/:VersionNumber',
    describeRoute({
      operationId: 'UpdateDashboardPublishedVersion',
      description: 'Updates the published version of a dashboard.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDashboardPublishedVersionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': { schema: resolver(UnsupportedUserEditionExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DashboardId: z
          .string()
          .regex(/[\w\-]+/)
          .min(1)
          .max(512),
        VersionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/public-sharing-settings',
    describeRoute({
      operationId: 'UpdatePublicSharingSettings',
      description:
        '<p>Use the <code>UpdatePublicSharingSettings</code> operation to turn on or turn off the public sharing settings of an Amazon QuickSight dashboard.</p> <p>To use this operation, turn on session capacity pricing for your Amazon QuickSight account.</p> <p>Before you can turn on public sharing on your account, make sure to give public sharing permissions to an administrative user in the Identity and Access Management (IAM) console. For more information on using IAM with Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/security_iam_service-with-iam.html">Using Amazon QuickSight with IAM</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdatePublicSharingSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': { schema: resolver(UnsupportedPricingPlanExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        PublicSharingEnabled: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
