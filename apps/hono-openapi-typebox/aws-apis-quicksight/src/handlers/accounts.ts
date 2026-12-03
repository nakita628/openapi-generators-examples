import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountsHandler = new Hono()
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    describeRoute({
      operationId: 'DescribeIngestion',
      description: 'Describes a SPICE ingestion.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeIngestionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
          IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateIngestionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String(),
          IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IngestionType: Type.Optional(
            Type.Union([Type.Literal('INCREMENTAL_REFRESH'), Type.Literal('FULL_REFRESH')], {
              description:
                'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelIngestionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
          IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAccountCustomizationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAccountCustomizationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AccountCustomization: Type.Object(
            {
              DefaultTheme: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description: 'The default theme for this Amazon QuickSight subscription.',
                  }),
                ]),
              ),
              DefaultEmailCustomizationTemplate: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({ description: 'The default email customization template.' }),
                ]),
              ),
            },
            {
              description:
                'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
            },
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAccountCustomizationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AccountCustomization: Type.Object(
            {
              DefaultTheme: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description: 'The default theme for this Amazon QuickSight subscription.',
                  }),
                ]),
              ),
              DefaultEmailCustomizationTemplate: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({ description: 'The default email customization template.' }),
                ]),
              ),
            },
            {
              description:
                'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
            },
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description: 'A list of the tags that you want to attach to this resource.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAccountCustomizationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
          }),
          Parameters: Type.Optional(
            Type.Object(
              {
                StringParameters: Type.Optional(
                  Type.Intersect([
                    StringParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of string.' }),
                  ]),
                ),
                IntegerParameters: Type.Optional(
                  Type.Intersect([
                    IntegerParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of integer.' }),
                  ]),
                ),
                DecimalParameters: Type.Optional(
                  Type.Intersect([
                    DecimalParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of decimal.' }),
                  ]),
                ),
                DateTimeParameters: Type.Optional(
                  Type.Intersect([
                    DateTimeParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of date-time.' }),
                  ]),
                ),
              },
              {
                description:
                  "A list of Amazon QuickSight parameters and the list's override values.",
              },
            ),
          ),
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    AnalysisSourceTemplateSchema,
                    Type.Any({
                      description: 'The source template for the source entity of the analysis.',
                    }),
                  ]),
                ),
              },
              { description: 'The source entity of an analysis.' },
            ),
          ),
          ThemeArn: Type.Optional(
            Type.String({
              description:
                "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetIdentifierDeclarations: Type.Optional(
                  Type.Intersect([
                    DataSetIdentifierDeclarationListSchema,
                    Type.Any({
                      description:
                        'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({
                      description:
                        'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the analysis.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The definition of an analysis.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
          }),
          Parameters: Type.Optional(
            Type.Object(
              {
                StringParameters: Type.Optional(
                  Type.Intersect([
                    StringParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of string.' }),
                  ]),
                ),
                IntegerParameters: Type.Optional(
                  Type.Intersect([
                    IntegerParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of integer.' }),
                  ]),
                ),
                DecimalParameters: Type.Optional(
                  Type.Intersect([
                    DecimalParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of decimal.' }),
                  ]),
                ),
                DateTimeParameters: Type.Optional(
                  Type.Intersect([
                    DateTimeParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of date-time.' }),
                  ]),
                ),
              },
              {
                description:
                  "A list of Amazon QuickSight parameters and the list's override values.",
              },
            ),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description:
                '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            }),
          ),
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    AnalysisSourceTemplateSchema,
                    Type.Any({
                      description: 'The source template for the source entity of the analysis.',
                    }),
                  ]),
                ),
              },
              { description: 'The source entity of an analysis.' },
            ),
          ),
          ThemeArn: Type.Optional(
            Type.String({
              description:
                "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetIdentifierDeclarations: Type.Optional(
                  Type.Intersect([
                    DataSetIdentifierDeclarationListSchema,
                    Type.Any({
                      description:
                        'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({
                      description:
                        'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the analysis.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The definition of an analysis.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'recovery-window-in-days': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 7,
                  () => 'must be >= 7',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'force-delete-without-recovery': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDashboardResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alias-name': Type.Optional(
            Type.String({
              pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
              minLength: 1,
              maxLength: 2048,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDashboardResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 2048,
            description: 'The display name of the dashboard.',
          }),
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    DashboardSourceTemplateSchema,
                    Type.Any({ description: 'Source template.' }),
                  ]),
                ),
              },
              { description: 'Dashboard source entity.' },
            ),
          ),
          Parameters: Type.Optional(
            Type.Object(
              {
                StringParameters: Type.Optional(
                  Type.Intersect([
                    StringParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of string.' }),
                  ]),
                ),
                IntegerParameters: Type.Optional(
                  Type.Intersect([
                    IntegerParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of integer.' }),
                  ]),
                ),
                DecimalParameters: Type.Optional(
                  Type.Intersect([
                    DecimalParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of decimal.' }),
                  ]),
                ),
                DateTimeParameters: Type.Optional(
                  Type.Intersect([
                    DateTimeParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of date-time.' }),
                  ]),
                ),
              },
              {
                description:
                  "A list of Amazon QuickSight parameters and the list's override values.",
              },
            ),
          ),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description: 'A description for the first version of the dashboard being created.',
            }),
          ),
          DashboardPublishOptions: Type.Optional(
            Type.Object(
              {
                AdHocFilteringOption: Type.Optional(
                  Type.Intersect([
                    AdHocFilteringOptionSchema,
                    Type.Any({ description: 'Ad hoc (one-time) filtering option.' }),
                  ]),
                ),
                ExportToCSVOption: Type.Optional(
                  Type.Intersect([
                    ExportToCSVOptionSchema,
                    Type.Any({ description: 'Export to .csv option.' }),
                  ]),
                ),
                SheetControlsOption: Type.Optional(
                  Type.Intersect([
                    SheetControlsOptionSchema,
                    Type.Any({ description: 'Sheet controls option.' }),
                  ]),
                ),
                VisualPublishOptions: Type.Optional(
                  Type.Intersect([
                    DashboardVisualPublishOptionsSchema,
                    Type.Any({
                      description:
                        'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                      deprecated: true,
                    }),
                  ]),
                ),
                SheetLayoutElementMaximizationOption: Type.Optional(
                  Type.Intersect([
                    SheetLayoutElementMaximizationOptionSchema,
                    Type.Any({
                      description: 'The sheet layout maximization options of a dashbaord.',
                    }),
                  ]),
                ),
                VisualMenuOption: Type.Optional(
                  Type.Intersect([
                    VisualMenuOptionSchema,
                    Type.Any({ description: 'The menu options of a visual in a dashboard.' }),
                  ]),
                ),
                VisualAxisSortOption: Type.Optional(
                  Type.Intersect([
                    VisualAxisSortOptionSchema,
                    Type.Any({ description: 'The axis sort options of a dashboard.' }),
                  ]),
                ),
                ExportWithHiddenFieldsOption: Type.Optional(
                  Type.Intersect([
                    ExportWithHiddenFieldsOptionSchema,
                    Type.Any({
                      description: 'Determines if hidden fields are exported with a dashboard.',
                    }),
                  ]),
                ),
                DataPointDrillUpDownOption: Type.Optional(
                  Type.Intersect([
                    DataPointDrillUpDownOptionSchema,
                    Type.Any({
                      description: 'The drill-down options of data points in a dashboard.',
                    }),
                  ]),
                ),
                DataPointMenuLabelOption: Type.Optional(
                  Type.Intersect([
                    DataPointMenuLabelOptionSchema,
                    Type.Any({ description: 'The data point menu label options of a dashboard.' }),
                  ]),
                ),
                DataPointTooltipOption: Type.Optional(
                  Type.Intersect([
                    DataPointTooltipOptionSchema,
                    Type.Any({ description: 'The data point tool tip options of a dashboard.' }),
                  ]),
                ),
              },
              { description: 'Dashboard publish options.' },
            ),
          ),
          ThemeArn: Type.Optional(
            Type.String({
              description:
                'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetIdentifierDeclarations: Type.Optional(
                  Type.Intersect([
                    DataSetIdentifierDeclarationListSchema,
                    Type.Any({
                      description:
                        "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({ description: 'An array of sheet definitions for a dashboard.' }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the dashboard.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The contents of a dashboard.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDashboardResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 2048,
            description: 'The display name of the dashboard.',
          }),
          Parameters: Type.Optional(
            Type.Object(
              {
                StringParameters: Type.Optional(
                  Type.Intersect([
                    StringParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of string.' }),
                  ]),
                ),
                IntegerParameters: Type.Optional(
                  Type.Intersect([
                    IntegerParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of integer.' }),
                  ]),
                ),
                DecimalParameters: Type.Optional(
                  Type.Intersect([
                    DecimalParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of decimal.' }),
                  ]),
                ),
                DateTimeParameters: Type.Optional(
                  Type.Intersect([
                    DateTimeParameterListSchema,
                    Type.Any({ description: 'The parameters that have a data type of date-time.' }),
                  ]),
                ),
              },
              {
                description:
                  "A list of Amazon QuickSight parameters and the list's override values.",
              },
            ),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description:
                '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
            }),
          ),
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    DashboardSourceTemplateSchema,
                    Type.Any({ description: 'Source template.' }),
                  ]),
                ),
              },
              { description: 'Dashboard source entity.' },
            ),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
            }),
          ),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description: 'A description for the first version of the dashboard being created.',
            }),
          ),
          DashboardPublishOptions: Type.Optional(
            Type.Object(
              {
                AdHocFilteringOption: Type.Optional(
                  Type.Intersect([
                    AdHocFilteringOptionSchema,
                    Type.Any({ description: 'Ad hoc (one-time) filtering option.' }),
                  ]),
                ),
                ExportToCSVOption: Type.Optional(
                  Type.Intersect([
                    ExportToCSVOptionSchema,
                    Type.Any({ description: 'Export to .csv option.' }),
                  ]),
                ),
                SheetControlsOption: Type.Optional(
                  Type.Intersect([
                    SheetControlsOptionSchema,
                    Type.Any({ description: 'Sheet controls option.' }),
                  ]),
                ),
                VisualPublishOptions: Type.Optional(
                  Type.Intersect([
                    DashboardVisualPublishOptionsSchema,
                    Type.Any({
                      description:
                        'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                      deprecated: true,
                    }),
                  ]),
                ),
                SheetLayoutElementMaximizationOption: Type.Optional(
                  Type.Intersect([
                    SheetLayoutElementMaximizationOptionSchema,
                    Type.Any({
                      description: 'The sheet layout maximization options of a dashbaord.',
                    }),
                  ]),
                ),
                VisualMenuOption: Type.Optional(
                  Type.Intersect([
                    VisualMenuOptionSchema,
                    Type.Any({ description: 'The menu options of a visual in a dashboard.' }),
                  ]),
                ),
                VisualAxisSortOption: Type.Optional(
                  Type.Intersect([
                    VisualAxisSortOptionSchema,
                    Type.Any({ description: 'The axis sort options of a dashboard.' }),
                  ]),
                ),
                ExportWithHiddenFieldsOption: Type.Optional(
                  Type.Intersect([
                    ExportWithHiddenFieldsOptionSchema,
                    Type.Any({
                      description: 'Determines if hidden fields are exported with a dashboard.',
                    }),
                  ]),
                ),
                DataPointDrillUpDownOption: Type.Optional(
                  Type.Intersect([
                    DataPointDrillUpDownOptionSchema,
                    Type.Any({
                      description: 'The drill-down options of data points in a dashboard.',
                    }),
                  ]),
                ),
                DataPointMenuLabelOption: Type.Optional(
                  Type.Intersect([
                    DataPointMenuLabelOptionSchema,
                    Type.Any({ description: 'The data point menu label options of a dashboard.' }),
                  ]),
                ),
                DataPointTooltipOption: Type.Optional(
                  Type.Intersect([
                    DataPointTooltipOptionSchema,
                    Type.Any({ description: 'The data point tool tip options of a dashboard.' }),
                  ]),
                ),
              },
              { description: 'Dashboard publish options.' },
            ),
          ),
          ThemeArn: Type.Optional(
            Type.String({
              description:
                'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetIdentifierDeclarations: Type.Optional(
                  Type.Intersect([
                    DataSetIdentifierDeclarationListSchema,
                    Type.Any({
                      description:
                        "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({ description: 'An array of sheet definitions for a dashboard.' }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the dashboard.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The contents of a dashboard.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDashboardResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDataSetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDataSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '487': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String({
            description:
              'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
          Name: Type.String({
            minLength: 1,
            maxLength: 128,
            description: 'The display name for the dataset.',
          }),
          PhysicalTableMap: Type.Record(Type.String(), PhysicalTableSchema, {
            minProperties: 0,
            maxProperties: 32,
            description:
              'Declares the physical tables that are available in the underlying data sources.',
          }),
          LogicalTableMap: Type.Optional(
            Type.Record(Type.String(), LogicalTableSchema, {
              minProperties: 1,
              maxProperties: 64,
              description:
                'Configures the combination and transformation of the data from the physical tables.',
            }),
          ),
          ImportMode: Type.Union([Type.Literal('SPICE'), Type.Literal('DIRECT_QUERY')], {
            description: 'Indicates whether you want to import the data into SPICE.',
          }),
          ColumnGroups: Type.Optional(
            Type.Array(ColumnGroupSchema, {
              minItems: 1,
              maxItems: 8,
              description:
                'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            }),
          ),
          FieldFolders: Type.Optional(
            Type.Record(Type.String(), FieldFolderSchema, {
              description:
                'The folder that contains fields and nested subfolders for your dataset.',
            }),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'A list of resource permissions on the dataset.',
            }),
          ),
          RowLevelPermissionDataSet: Type.Optional(
            Type.Object(
              {
                Namespace: Type.Optional(
                  Type.Intersect([
                    NamespaceSchema,
                    Type.Any({
                      description:
                        'The namespace associated with the dataset that contains permissions for RLS.',
                    }),
                  ]),
                ),
                Arn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    }),
                  ]),
                ),
                PermissionPolicy: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionPolicySchema,
                    Type.Any({
                      description:
                        'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    }),
                  ]),
                ),
                FormatVersion: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionFormatVersionSchema,
                    Type.Any({
                      description:
                        '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    }),
                  ]),
                ),
                Status: Type.Optional(
                  Type.Intersect([
                    StatusSchema,
                    Type.Any({
                      description:
                        'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
              },
            ),
          ),
          RowLevelPermissionTagConfiguration: Type.Optional(
            Type.Object(
              {
                Status: Type.Optional(
                  Type.Intersect([
                    StatusSchema,
                    Type.Any({
                      description:
                        'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    }),
                  ]),
                ),
                TagRules: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionTagRuleListSchema,
                    Type.Any({
                      description:
                        'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    }),
                  ]),
                ),
                TagRuleConfigurations: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionTagRuleConfigurationListSchema,
                    Type.Any({
                      description:
                        'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    }),
                  ]),
                ),
              },
              { description: 'The configuration of tags on a dataset to set row-level security. ' },
            ),
          ),
          ColumnLevelPermissionRules: Type.Optional(
            Type.Array(ColumnLevelPermissionRuleSchema, {
              minItems: 1,
              description:
                'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
            }),
          ),
          DataSetUsageConfiguration: Type.Optional(
            Type.Object(
              {
                DisableUseAsDirectQuerySource: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    }),
                  ]),
                ),
                DisableUseAsImportedSource: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The usage configuration to apply to child datasets that reference this dataset as a source.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDataSourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDataSourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DataSourceId: Type.String({
            description:
              'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
          }),
          Name: Type.String({
            minLength: 1,
            maxLength: 128,
            description: 'A display name for the data source.',
          }),
          Type: Type.Union(
            [
              Type.Literal('ADOBE_ANALYTICS'),
              Type.Literal('AMAZON_ELASTICSEARCH'),
              Type.Literal('ATHENA'),
              Type.Literal('AURORA'),
              Type.Literal('AURORA_POSTGRESQL'),
              Type.Literal('AWS_IOT_ANALYTICS'),
              Type.Literal('GITHUB'),
              Type.Literal('JIRA'),
              Type.Literal('MARIADB'),
              Type.Literal('MYSQL'),
              Type.Literal('ORACLE'),
              Type.Literal('POSTGRESQL'),
              Type.Literal('PRESTO'),
              Type.Literal('REDSHIFT'),
              Type.Literal('S3'),
              Type.Literal('SALESFORCE'),
              Type.Literal('SERVICENOW'),
              Type.Literal('SNOWFLAKE'),
              Type.Literal('SPARK'),
              Type.Literal('SQLSERVER'),
              Type.Literal('TERADATA'),
              Type.Literal('TWITTER'),
              Type.Literal('TIMESTREAM'),
              Type.Literal('AMAZON_OPENSEARCH'),
              Type.Literal('EXASOL'),
              Type.Literal('DATABRICKS'),
            ],
            {
              description:
                '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
            },
          ),
          DataSourceParameters: Type.Optional(
            Type.Object(
              {
                AmazonElasticsearchParameters: Type.Optional(
                  Type.Intersect([
                    AmazonElasticsearchParametersSchema,
                    Type.Any({ description: 'The parameters for OpenSearch.' }),
                  ]),
                ),
                AthenaParameters: Type.Optional(
                  Type.Intersect([
                    AthenaParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Athena.' }),
                  ]),
                ),
                AuroraParameters: Type.Optional(
                  Type.Intersect([
                    AuroraParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Aurora MySQL.' }),
                  ]),
                ),
                AuroraPostgreSqlParameters: Type.Optional(
                  Type.Intersect([
                    AuroraPostgreSqlParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Aurora.' }),
                  ]),
                ),
                AwsIotAnalyticsParameters: Type.Optional(
                  Type.Intersect([
                    AwsIotAnalyticsParametersSchema,
                    Type.Any({ description: 'The parameters for IoT Analytics.' }),
                  ]),
                ),
                JiraParameters: Type.Optional(
                  Type.Intersect([
                    JiraParametersSchema,
                    Type.Any({ description: 'The parameters for Jira.' }),
                  ]),
                ),
                MariaDbParameters: Type.Optional(
                  Type.Intersect([
                    MariaDbParametersSchema,
                    Type.Any({ description: 'The parameters for MariaDB.' }),
                  ]),
                ),
                MySqlParameters: Type.Optional(
                  Type.Intersect([
                    MySqlParametersSchema,
                    Type.Any({ description: 'The parameters for MySQL.' }),
                  ]),
                ),
                OracleParameters: Type.Optional(
                  Type.Intersect([
                    OracleParametersSchema,
                    Type.Any({ description: 'The parameters for Oracle.' }),
                  ]),
                ),
                PostgreSqlParameters: Type.Optional(
                  Type.Intersect([
                    PostgreSqlParametersSchema,
                    Type.Any({ description: 'The parameters for PostgreSQL.' }),
                  ]),
                ),
                PrestoParameters: Type.Optional(
                  Type.Intersect([
                    PrestoParametersSchema,
                    Type.Any({ description: 'The parameters for Presto.' }),
                  ]),
                ),
                RdsParameters: Type.Optional(
                  Type.Intersect([
                    RdsParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon RDS.' }),
                  ]),
                ),
                RedshiftParameters: Type.Optional(
                  Type.Intersect([
                    RedshiftParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Redshift.' }),
                  ]),
                ),
                S3Parameters: Type.Optional(
                  Type.Intersect([
                    S3ParametersSchema,
                    Type.Any({ description: 'The parameters for S3.' }),
                  ]),
                ),
                ServiceNowParameters: Type.Optional(
                  Type.Intersect([
                    ServiceNowParametersSchema,
                    Type.Any({ description: 'The parameters for ServiceNow.' }),
                  ]),
                ),
                SnowflakeParameters: Type.Optional(
                  Type.Intersect([
                    SnowflakeParametersSchema,
                    Type.Any({ description: 'The parameters for Snowflake.' }),
                  ]),
                ),
                SparkParameters: Type.Optional(
                  Type.Intersect([
                    SparkParametersSchema,
                    Type.Any({ description: 'The parameters for Spark.' }),
                  ]),
                ),
                SqlServerParameters: Type.Optional(
                  Type.Intersect([
                    SqlServerParametersSchema,
                    Type.Any({ description: 'The parameters for SQL Server.' }),
                  ]),
                ),
                TeradataParameters: Type.Optional(
                  Type.Intersect([
                    TeradataParametersSchema,
                    Type.Any({ description: 'The parameters for Teradata.' }),
                  ]),
                ),
                TwitterParameters: Type.Optional(
                  Type.Intersect([
                    TwitterParametersSchema,
                    Type.Any({ description: 'The parameters for Twitter.' }),
                  ]),
                ),
                AmazonOpenSearchParameters: Type.Optional(
                  Type.Intersect([
                    AmazonOpenSearchParametersSchema,
                    Type.Any({ description: 'The parameters for OpenSearch.' }),
                  ]),
                ),
                ExasolParameters: Type.Optional(
                  Type.Intersect([
                    ExasolParametersSchema,
                    Type.Any({ description: 'The parameters for Exasol.' }),
                  ]),
                ),
                DatabricksParameters: Type.Optional(
                  Type.Intersect([
                    DatabricksParametersSchema,
                    Type.Any({
                      description:
                        'The required parameters that are needed to connect to a Databricks data source.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
              },
            ),
          ),
          Credentials: Type.Optional(
            Type.Object(
              {
                CredentialPair: Type.Optional(
                  Type.Intersect([
                    CredentialPairSchema,
                    Type.Any({
                      description:
                        'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    }),
                  ]),
                ),
                CopySourceArn: Type.Optional(
                  Type.Intersect([
                    CopySourceArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    }),
                  ]),
                ),
                SecretArn: Type.Optional(
                  Type.Intersect([
                    SecretArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
              },
            ),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'A list of resource permissions on the data source.',
            }),
          ),
          VpcConnectionProperties: Type.Optional(
            Type.Object(
              {
                VpcConnectionArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description: 'The Amazon Resource Name (ARN) for the VPC connection.',
                    }),
                  ]),
                ),
              },
              { description: 'VPC connection properties.' },
            ),
          ),
          SslProperties: Type.Optional(
            Type.Object(
              {
                DisableSsl: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description: 'A Boolean option to control whether SSL should be disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
              },
            ),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The name of the folder.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 200, description: 'The name of the folder.' }),
          ),
          FolderType: Type.Optional(
            Type.Literal('SHARED', {
              description:
                'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
            }),
          ),
          ParentFolderArn: Type.Optional(
            Type.String({
              description:
                '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
            }),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description:
                '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description: 'Tags for the folder.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteFolderResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateFolderMembershipResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
          MemberId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
          MemberType: Type.Union([
            Type.Literal('DASHBOARD'),
            Type.Literal('ANALYSIS'),
            Type.Literal('DATASET'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteFolderMembershipResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
          MemberId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
          MemberType: Type.Union([
            Type.Literal('DASHBOARD'),
            Type.Literal('ANALYSIS'),
            Type.Literal('DATASET'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListGroupsResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateGroupResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GroupName: Type.String({
            pattern: '[\\u0020-\\u00FF]+',
            minLength: 1,
            description: 'A name for the group that you want to create.',
          }),
          Description: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description: 'A description for the group that you want to create.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeGroupMembershipResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateGroupMembershipResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteGroupMembershipResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateIAMPolicyAssignmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentUpdatingExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AssignmentName: Type.String({
            pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
            minLength: 1,
            description:
              'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
          }),
          AssignmentStatus: Type.Union(
            [Type.Literal('ENABLED'), Type.Literal('DRAFT'), Type.Literal('DISABLED')],
            {
              description:
                "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
            },
          ),
          PolicyArn: Type.Optional(
            Type.String({
              description:
                'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            }),
          ),
          Identities: Type.Optional(
            Type.Record(Type.String(), IdentityNameListSchema, {
              description:
                'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateNamespaceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Namespace: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            maxLength: 64,
            description: 'The name that you want to use to describe the new namespace.',
          }),
          IdentityStore: Type.Literal('QUICKSIGHT', {
            description:
              'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
          }),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                "The tags that you want to associate with the namespace that you're creating.",
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListRefreshSchedulesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateRefreshScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String(),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Schedule: Type.Object(
            {
              ScheduleId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'An identifier for the refresh schedule.' }),
                ]),
              ),
              ScheduleFrequency: Type.Optional(
                Type.Intersect([
                  RefreshFrequencySchema,
                  Type.Any({ description: 'The frequency for the refresh schedule.' }),
                ]),
              ),
              StartAfterDateTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description:
                      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  }),
                ]),
              ),
              RefreshType: Type.Optional(
                Type.Intersect([
                  IngestionTypeSchema,
                  Type.Any({
                    description:
                      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
                ]),
              ),
              Arn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description: 'The Amazon Resource Name (ARN) for the refresh schedule.',
                  }),
                ]),
              ),
            },
            { description: 'The refresh schedule of a dataset.' },
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateRefreshScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String(),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Schedule: Type.Object(
            {
              ScheduleId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'An identifier for the refresh schedule.' }),
                ]),
              ),
              ScheduleFrequency: Type.Optional(
                Type.Intersect([
                  RefreshFrequencySchema,
                  Type.Any({ description: 'The frequency for the refresh schedule.' }),
                ]),
              ),
              StartAfterDateTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description:
                      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  }),
                ]),
              ),
              RefreshType: Type.Optional(
                Type.Intersect([
                  IngestionTypeSchema,
                  Type.Any({
                    description:
                      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
                ]),
              ),
              Arn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description: 'The Amazon Resource Name (ARN) for the refresh schedule.',
                  }),
                ]),
              ),
            },
            { description: 'The refresh schedule of a dataset.' },
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alias-name': Type.Optional(
            Type.String({
              pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
              minLength: 1,
              maxLength: 2048,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceAnalysis: Type.Optional(
                  Type.Intersect([
                    TemplateSourceAnalysisSchema,
                    Type.Any({
                      description: 'The source analysis, if it is based on an analysis.',
                    }),
                  ]),
                ),
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    TemplateSourceTemplateSchema,
                    Type.Any({
                      description: 'The source template, if it is based on an template.',
                    }),
                  ]),
                ),
              },
              { description: 'The source entity of the template.' },
            ),
          ),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description:
                'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            }),
          ),
          Name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 2048,
              description: 'The name for the template.',
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetConfigurations: Type.Optional(
                  Type.Intersect([
                    DataSetConfigurationListSchema,
                    Type.Any({
                      description:
                        'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({ description: 'An array of sheet definitions for a template.' }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the template.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The detailed definition of a template.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 2048,
              description: 'A display name for the template.',
            }),
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'A list of resource permissions to be set on the template. ',
            }),
          ),
          SourceEntity: Type.Optional(
            Type.Object(
              {
                SourceAnalysis: Type.Optional(
                  Type.Intersect([
                    TemplateSourceAnalysisSchema,
                    Type.Any({
                      description: 'The source analysis, if it is based on an analysis.',
                    }),
                  ]),
                ),
                SourceTemplate: Type.Optional(
                  Type.Intersect([
                    TemplateSourceTemplateSchema,
                    Type.Any({
                      description: 'The source template, if it is based on an template.',
                    }),
                  ]),
                ),
              },
              { description: 'The source entity of the template.' },
            ),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
            }),
          ),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description:
                'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            }),
          ),
          Definition: Type.Optional(
            Type.Object(
              {
                DataSetConfigurations: Type.Optional(
                  Type.Intersect([
                    DataSetConfigurationListSchema,
                    Type.Any({
                      description:
                        'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    }),
                  ]),
                ),
                Sheets: Type.Optional(
                  Type.Intersect([
                    SheetDefinitionListSchema,
                    Type.Any({ description: 'An array of sheet definitions for a template.' }),
                  ]),
                ),
                CalculatedFields: Type.Optional(
                  Type.Intersect([
                    CalculatedFieldsSchema,
                    Type.Any({
                      description: 'An array of calculated field definitions for the template.',
                    }),
                  ]),
                ),
                ParameterDeclarations: Type.Optional(
                  Type.Intersect([
                    ParameterDeclarationListSchema,
                    Type.Any({
                      description:
                        '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    }),
                  ]),
                ),
                FilterGroups: Type.Optional(
                  Type.Intersect([
                    FilterGroupListSchema,
                    Type.Any({
                      description:
                        '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    }),
                  ]),
                ),
                ColumnConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnConfigurationListSchema,
                    Type.Any({
                      description:
                        " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    }),
                  ]),
                ),
                AnalysisDefaults: Type.Optional(AnalysisDefaultsSchema),
              },
              { description: 'The detailed definition of a template.' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeTemplateAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTemplateAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TemplateVersionNumber: Type.Integer({
            minimum: 1,
            description: 'The version number of the template.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTemplateAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TemplateVersionNumber: Type.Integer({
            minimum: 1,
            description: 'The version number of the template.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteTemplateAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeThemeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^(aws|[0-9]{12})$' }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alias-name': Type.Optional(
            Type.String({
              pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
              minLength: 1,
              maxLength: 2048,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateThemeResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 2048, description: 'The name for the theme.' }),
          ),
          BaseThemeId: Type.String({
            pattern: '[\\w\\-]+',
            minLength: 1,
            maxLength: 512,
            description:
              'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          }),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description:
                "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
            }),
          ),
          Configuration: Type.Optional(
            Type.Object(
              {
                DataColorPalette: Type.Optional(
                  Type.Intersect([
                    DataColorPaletteSchema,
                    Type.Any({ description: 'Color properties that apply to chart data colors.' }),
                  ]),
                ),
                UIColorPalette: Type.Optional(
                  Type.Intersect([
                    UIColorPaletteSchema,
                    Type.Any({
                      description:
                        'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                    }),
                  ]),
                ),
                Sheet: Type.Optional(
                  Type.Intersect([
                    SheetStyleSchema,
                    Type.Any({ description: 'Display options related to sheets.' }),
                  ]),
                ),
                Typography: Type.Optional(TypographySchema),
              },
              {
                description:
                  'The theme configuration. This configuration contains all of the display properties for a theme.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateThemeResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 2048,
            description: 'A display name for the theme.',
          }),
          BaseThemeId: Type.String({
            pattern: '[\\w\\-]+',
            minLength: 1,
            maxLength: 512,
            description:
              'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
          }),
          VersionDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description:
                "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
            }),
          ),
          Configuration: Type.Object(
            {
              DataColorPalette: Type.Optional(
                Type.Intersect([
                  DataColorPaletteSchema,
                  Type.Any({ description: 'Color properties that apply to chart data colors.' }),
                ]),
              ),
              UIColorPalette: Type.Optional(
                Type.Intersect([
                  UIColorPaletteSchema,
                  Type.Any({
                    description:
                      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                  }),
                ]),
              ),
              Sheet: Type.Optional(
                Type.Intersect([
                  SheetStyleSchema,
                  Type.Any({ description: 'Display options related to sheets.' }),
                ]),
              ),
              Typography: Type.Optional(TypographySchema),
            },
            {
              description:
                'The theme configuration. This configuration contains all of the display properties for a theme.',
            },
          ),
          Permissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'A valid grouping of resource permissions to apply to the new theme. ',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 200,
              description:
                'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteThemeResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeThemeAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateThemeAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ThemeVersionNumber: Type.Integer({
            minimum: 1,
            description: 'The version number of the theme that the alias should reference.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateThemeAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ThemeVersionNumber: Type.Integer({
            minimum: 1,
            description: 'The version number of the theme.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteThemeAliasResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          AliasName: Type.String({
            pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
            minLength: 1,
            maxLength: 2048,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDataSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDataSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 128,
            description: 'The display name for the dataset.',
          }),
          PhysicalTableMap: Type.Record(Type.String(), PhysicalTableSchema, {
            minProperties: 0,
            maxProperties: 32,
            description:
              'Declares the physical tables that are available in the underlying data sources.',
          }),
          LogicalTableMap: Type.Optional(
            Type.Record(Type.String(), LogicalTableSchema, {
              minProperties: 1,
              maxProperties: 64,
              description:
                'Configures the combination and transformation of the data from the physical tables.',
            }),
          ),
          ImportMode: Type.Union([Type.Literal('SPICE'), Type.Literal('DIRECT_QUERY')], {
            description: 'Indicates whether you want to import the data into SPICE.',
          }),
          ColumnGroups: Type.Optional(
            Type.Array(ColumnGroupSchema, {
              minItems: 1,
              maxItems: 8,
              description:
                'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            }),
          ),
          FieldFolders: Type.Optional(
            Type.Record(Type.String(), FieldFolderSchema, {
              description:
                'The folder that contains fields and nested subfolders for your dataset.',
            }),
          ),
          RowLevelPermissionDataSet: Type.Optional(
            Type.Object(
              {
                Namespace: Type.Optional(
                  Type.Intersect([
                    NamespaceSchema,
                    Type.Any({
                      description:
                        'The namespace associated with the dataset that contains permissions for RLS.',
                    }),
                  ]),
                ),
                Arn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    }),
                  ]),
                ),
                PermissionPolicy: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionPolicySchema,
                    Type.Any({
                      description:
                        'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    }),
                  ]),
                ),
                FormatVersion: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionFormatVersionSchema,
                    Type.Any({
                      description:
                        '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    }),
                  ]),
                ),
                Status: Type.Optional(
                  Type.Intersect([
                    StatusSchema,
                    Type.Any({
                      description:
                        'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
              },
            ),
          ),
          RowLevelPermissionTagConfiguration: Type.Optional(
            Type.Object(
              {
                Status: Type.Optional(
                  Type.Intersect([
                    StatusSchema,
                    Type.Any({
                      description:
                        'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    }),
                  ]),
                ),
                TagRules: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionTagRuleListSchema,
                    Type.Any({
                      description:
                        'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    }),
                  ]),
                ),
                TagRuleConfigurations: Type.Optional(
                  Type.Intersect([
                    RowLevelPermissionTagRuleConfigurationListSchema,
                    Type.Any({
                      description:
                        'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    }),
                  ]),
                ),
              },
              { description: 'The configuration of tags on a dataset to set row-level security. ' },
            ),
          ),
          ColumnLevelPermissionRules: Type.Optional(
            Type.Array(ColumnLevelPermissionRuleSchema, {
              minItems: 1,
              description:
                'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            }),
          ),
          DataSetUsageConfiguration: Type.Optional(
            Type.Object(
              {
                DisableUseAsDirectQuerySource: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    }),
                  ]),
                ),
                DisableUseAsImportedSource: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The usage configuration to apply to child datasets that reference this dataset as a source.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDataSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(DescribeDataSetRefreshPropertiesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PutDataSetRefreshPropertiesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DataSetRefreshProperties: Type.Object(
            {
              RefreshConfiguration: Type.Optional(
                Type.Intersect([
                  RefreshConfigurationSchema,
                  Type.Any({ description: 'The refresh configuration for a dataset.' }),
                ]),
              ),
            },
            { description: 'The refresh properties of a dataset.' },
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDataSetRefreshPropertiesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDataSourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDataSourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            minLength: 1,
            maxLength: 128,
            description: 'A display name for the data source.',
          }),
          DataSourceParameters: Type.Optional(
            Type.Object(
              {
                AmazonElasticsearchParameters: Type.Optional(
                  Type.Intersect([
                    AmazonElasticsearchParametersSchema,
                    Type.Any({ description: 'The parameters for OpenSearch.' }),
                  ]),
                ),
                AthenaParameters: Type.Optional(
                  Type.Intersect([
                    AthenaParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Athena.' }),
                  ]),
                ),
                AuroraParameters: Type.Optional(
                  Type.Intersect([
                    AuroraParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Aurora MySQL.' }),
                  ]),
                ),
                AuroraPostgreSqlParameters: Type.Optional(
                  Type.Intersect([
                    AuroraPostgreSqlParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Aurora.' }),
                  ]),
                ),
                AwsIotAnalyticsParameters: Type.Optional(
                  Type.Intersect([
                    AwsIotAnalyticsParametersSchema,
                    Type.Any({ description: 'The parameters for IoT Analytics.' }),
                  ]),
                ),
                JiraParameters: Type.Optional(
                  Type.Intersect([
                    JiraParametersSchema,
                    Type.Any({ description: 'The parameters for Jira.' }),
                  ]),
                ),
                MariaDbParameters: Type.Optional(
                  Type.Intersect([
                    MariaDbParametersSchema,
                    Type.Any({ description: 'The parameters for MariaDB.' }),
                  ]),
                ),
                MySqlParameters: Type.Optional(
                  Type.Intersect([
                    MySqlParametersSchema,
                    Type.Any({ description: 'The parameters for MySQL.' }),
                  ]),
                ),
                OracleParameters: Type.Optional(
                  Type.Intersect([
                    OracleParametersSchema,
                    Type.Any({ description: 'The parameters for Oracle.' }),
                  ]),
                ),
                PostgreSqlParameters: Type.Optional(
                  Type.Intersect([
                    PostgreSqlParametersSchema,
                    Type.Any({ description: 'The parameters for PostgreSQL.' }),
                  ]),
                ),
                PrestoParameters: Type.Optional(
                  Type.Intersect([
                    PrestoParametersSchema,
                    Type.Any({ description: 'The parameters for Presto.' }),
                  ]),
                ),
                RdsParameters: Type.Optional(
                  Type.Intersect([
                    RdsParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon RDS.' }),
                  ]),
                ),
                RedshiftParameters: Type.Optional(
                  Type.Intersect([
                    RedshiftParametersSchema,
                    Type.Any({ description: 'The parameters for Amazon Redshift.' }),
                  ]),
                ),
                S3Parameters: Type.Optional(
                  Type.Intersect([
                    S3ParametersSchema,
                    Type.Any({ description: 'The parameters for S3.' }),
                  ]),
                ),
                ServiceNowParameters: Type.Optional(
                  Type.Intersect([
                    ServiceNowParametersSchema,
                    Type.Any({ description: 'The parameters for ServiceNow.' }),
                  ]),
                ),
                SnowflakeParameters: Type.Optional(
                  Type.Intersect([
                    SnowflakeParametersSchema,
                    Type.Any({ description: 'The parameters for Snowflake.' }),
                  ]),
                ),
                SparkParameters: Type.Optional(
                  Type.Intersect([
                    SparkParametersSchema,
                    Type.Any({ description: 'The parameters for Spark.' }),
                  ]),
                ),
                SqlServerParameters: Type.Optional(
                  Type.Intersect([
                    SqlServerParametersSchema,
                    Type.Any({ description: 'The parameters for SQL Server.' }),
                  ]),
                ),
                TeradataParameters: Type.Optional(
                  Type.Intersect([
                    TeradataParametersSchema,
                    Type.Any({ description: 'The parameters for Teradata.' }),
                  ]),
                ),
                TwitterParameters: Type.Optional(
                  Type.Intersect([
                    TwitterParametersSchema,
                    Type.Any({ description: 'The parameters for Twitter.' }),
                  ]),
                ),
                AmazonOpenSearchParameters: Type.Optional(
                  Type.Intersect([
                    AmazonOpenSearchParametersSchema,
                    Type.Any({ description: 'The parameters for OpenSearch.' }),
                  ]),
                ),
                ExasolParameters: Type.Optional(
                  Type.Intersect([
                    ExasolParametersSchema,
                    Type.Any({ description: 'The parameters for Exasol.' }),
                  ]),
                ),
                DatabricksParameters: Type.Optional(
                  Type.Intersect([
                    DatabricksParametersSchema,
                    Type.Any({
                      description:
                        'The required parameters that are needed to connect to a Databricks data source.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
              },
            ),
          ),
          Credentials: Type.Optional(
            Type.Object(
              {
                CredentialPair: Type.Optional(
                  Type.Intersect([
                    CredentialPairSchema,
                    Type.Any({
                      description:
                        'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    }),
                  ]),
                ),
                CopySourceArn: Type.Optional(
                  Type.Intersect([
                    CopySourceArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    }),
                  ]),
                ),
                SecretArn: Type.Optional(
                  Type.Intersect([
                    SecretArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
              },
            ),
          ),
          VpcConnectionProperties: Type.Optional(
            Type.Object(
              {
                VpcConnectionArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description: 'The Amazon Resource Name (ARN) for the VPC connection.',
                    }),
                  ]),
                ),
              },
              { description: 'VPC connection properties.' },
            ),
          ),
          SslProperties: Type.Optional(
            Type.Object(
              {
                DisableSsl: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description: 'A Boolean option to control whether SSL should be disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDataSourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateGroupResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 512,
              description: 'The description for the group that you want to update.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteGroupResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteIAMPolicyAssignmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentUpdatingExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AssignmentName: Type.String({
            pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
            minLength: 1,
          }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeNamespaceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteNamespaceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeRefreshScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
          ScheduleId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteRefreshScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String(),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ScheduleId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateUserResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Email: Type.String({
            description: 'The email address of the user that you want to update.',
          }),
          Role: Type.Union(
            [
              Type.Literal('ADMIN'),
              Type.Literal('AUTHOR'),
              Type.Literal('READER'),
              Type.Literal('RESTRICTED_AUTHOR'),
              Type.Literal('RESTRICTED_READER'),
            ],
            {
              description:
                '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
            },
          ),
          CustomPermissionsName: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9+=,.@_-]+$',
              minLength: 1,
              maxLength: 64,
              description:
                "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
            }),
          ),
          UnapplyCustomPermissions: Type.Optional(
            Type.Boolean({
              description:
                "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
            }),
          ),
          ExternalLoginFederationProviderType: Type.Optional(
            Type.String({
              description:
                '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
            }),
          ),
          CustomFederationProviderUrl: Type.Optional(
            Type.String({
              description:
                'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            }),
          ),
          ExternalLoginId: Type.Optional(
            Type.String({
              description: 'The identity ID for a user in the external login provider.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteUserResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteUserByPrincipalIdResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          PrincipalId: Type.String(),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAccountSettingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAccountSettingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DefaultNamespace: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            maxLength: 64,
            description:
              'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
          }),
          NotificationEmail: Type.Optional(
            Type.String({
              description:
                'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
            }),
          ),
          TerminationProtectionEnabled: Type.Optional(
            Type.Boolean({
              description:
                "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAnalysisDefinitionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAnalysisPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAnalysisPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description:
                'A structure that describes the permissions to add and the principal to add them to.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description:
                'A structure that describes the permissions to remove and the principal to remove them from.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDashboardDefinitionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alias-name': Type.Optional(
            Type.String({
              pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
              minLength: 1,
              maxLength: 2048,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDashboardPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDashboardPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'The permissions that you want to grant on this resource.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'The permissions that you want to revoke from this resource.',
            }),
          ),
          GrantLinkPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 2,
              description: 'Grants link permissions to all users in a defined namespace.',
            }),
          ),
          RevokeLinkPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 2,
              description: 'Revokes link permissions from all users in a defined namespace.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDataSetPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDataSetPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSetId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'The resource permissions that you want to grant to the dataset.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'The resource permissions that you want to revoke from the dataset.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDataSourcePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDataSourcePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description:
                'A list of resource permissions that you want to grant on the data source.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description:
                'A list of resource permissions that you want to revoke on the data source.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeFolderPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateFolderPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'The permissions that you want to grant on a resource.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              minItems: 1,
              maxItems: 64,
              description: 'The permissions that you want to revoke from a resource.',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(DescribeFolderResolvedPermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeIAMPolicyAssignmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AssignmentName: Type.String({
            pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
            minLength: 1,
          }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateIAMPolicyAssignmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentUpdatingExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AssignmentName: Type.String({
            pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
            minLength: 1,
          }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AssignmentStatus: Type.Optional(
            Type.Union([Type.Literal('ENABLED'), Type.Literal('DRAFT'), Type.Literal('DISABLED')], {
              description:
                "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
            }),
          ),
          PolicyArn: Type.Optional(
            Type.String({
              description:
                'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            }),
          ),
          Identities: Type.Optional(
            Type.Record(Type.String(), IdentityNameListSchema, {
              description:
                'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeIpRestrictionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateIpRestrictionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IpRestrictionRuleMap: Type.Optional(
            Type.Record(Type.String(), IpRestrictionRuleDescriptionSchema, {
              description:
                'A map that describes the updated IP rules with CIDR ranges and descriptions.',
            }),
          ),
          Enabled: Type.Optional(
            Type.Boolean({ description: 'A value that specifies whether IP rules are turned on.' }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeTemplateDefinitionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'version-number': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alias-name': Type.Optional(
            Type.String({
              pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
              minLength: 1,
              maxLength: 2048,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeTemplatePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTemplatePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'A list of resource permissions to be granted on the template. ',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'A list of resource permissions to be revoked from the template. ',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeThemePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateThemePermissionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          GrantPermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'A list of resource permissions to be granted for the theme.',
            }),
          ),
          RevokePermissions: Type.Optional(
            Type.Array(ResourcePermissionSchema, {
              maxItems: 100,
              description: 'A list of resource permissions to be revoked from the theme.',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(GenerateEmbedUrlForAnonymousUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionLifetimeInMinutesInvalidExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPricingPlanExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SessionLifetimeInMinutes: Type.Optional(
            Type.Integer({
              minimum: 15,
              maximum: 600,
              description:
                'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            }),
          ),
          Namespace: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            maxLength: 64,
            description:
              'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
          }),
          SessionTags: Type.Optional(
            Type.Array(SessionTagSchema, {
              minItems: 1,
              maxItems: 50,
              description:
                '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
            }),
          ),
          AuthorizedResourceArns: Type.Array(ArnSchema, {
            description:
              'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
          }),
          ExperienceConfiguration: Type.Object(
            {
              Dashboard: Type.Optional(
                Type.Intersect([
                  AnonymousUserDashboardEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
                  }),
                ]),
              ),
              DashboardVisual: Type.Optional(
                Type.Intersect([
                  AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  }),
                ]),
              ),
              QSearchBar: Type.Optional(
                Type.Intersect([
                  AnonymousUserQSearchBarEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      'The Q search bar that you want to use for anonymous user embedding.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
            },
          ),
          AllowedDomains: Type.Optional(
            Type.Array(StringSchema, {
              description:
                '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(GenerateEmbedUrlForRegisteredUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuickSightUserNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionLifetimeInMinutesInvalidExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPricingPlanExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SessionLifetimeInMinutes: Type.Optional(
            Type.Integer({
              minimum: 15,
              maximum: 600,
              description:
                'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            }),
          ),
          UserArn: Type.String({
            description: 'The Amazon Resource Name for the registered user.',
          }),
          ExperienceConfiguration: Type.Object(
            {
              Dashboard: Type.Optional(
                Type.Intersect([
                  RegisteredUserDashboardEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration details for providing a dashboard embedding experience.',
                  }),
                ]),
              ),
              QuickSightConsole: Type.Optional(
                Type.Intersect([
                  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
                  }),
                ]),
              ),
              QSearchBar: Type.Optional(
                Type.Intersect([
                  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  }),
                ]),
              ),
              DashboardVisual: Type.Optional(
                Type.Intersect([
                  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
                  Type.Any({
                    description:
                      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
            },
          ),
          AllowedDomains: Type.Optional(
            Type.Array(StringSchema, {
              description:
                '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDashboardEmbedUrlResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'DomainNotWhitelistedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainNotWhitelistedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuickSightUserNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'IdentityTypeNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdentityTypeNotSupportedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionLifetimeInMinutesInvalidExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPricingPlanExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'creds-type': Type.Union([
            Type.Literal('IAM'),
            Type.Literal('QUICKSIGHT'),
            Type.Literal('ANONYMOUS'),
          ]),
          'session-lifetime': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 15,
                  () => 'must be >= 15',
                ),
                (value) => Number(value) <= 600,
                () => 'must be <= 600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'undo-redo-disabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'reset-disabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'state-persistence-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'user-arn': Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
          'additional-dashboard-ids': Type.Optional(
            Type.Array(ShortRestrictiveResourceIdSchema, { minItems: 1, maxItems: 20 }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSessionEmbedUrlResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'QuickSightUserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuickSightUserNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'SessionLifetimeInMinutesInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionLifetimeInMinutesInvalidExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'entry-point': Type.Optional(Type.String({ minLength: 1, maxLength: 1000 })),
          'session-lifetime': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 15,
                  () => 'must be >= 15',
                ),
                (value) => Number(value) <= 600,
                () => 'must be <= 600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'user-arn': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAnalysesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDashboardVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDashboardsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFolderMembersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListFoldersResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListGroupMembershipsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListIAMPolicyAssignmentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AssignmentStatus: Type.Optional(
            Type.Union([Type.Literal('ENABLED'), Type.Literal('DRAFT'), Type.Literal('DISABLED')], {
              description: 'The status of the assignments.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListIAMPolicyAssignmentsForUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentUpdatingException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentUpdatingExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListIngestionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DataSetId: Type.String(),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNamespacesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTemplateAliasesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-result': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTemplateVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTemplatesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-result': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListThemeAliasesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-result': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListThemeVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListThemesResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('QUICKSIGHT'), Type.Literal('CUSTOM'), Type.Literal('ALL')]),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListUserGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListUsersResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IdentityType: Type.Union([Type.Literal('IAM'), Type.Literal('QUICKSIGHT')], {
            description:
              '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
          }),
          Email: Type.String({
            description: 'The email address of the user that you want to register.',
          }),
          UserRole: Type.Union(
            [
              Type.Literal('ADMIN'),
              Type.Literal('AUTHOR'),
              Type.Literal('READER'),
              Type.Literal('RESTRICTED_AUTHOR'),
              Type.Literal('RESTRICTED_READER'),
            ],
            {
              description:
                "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
            },
          ),
          IamArn: Type.Optional(
            Type.String({
              description:
                'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
            }),
          ),
          SessionName: Type.Optional(
            Type.String({
              pattern: '[\\w+=.@-]*',
              minLength: 2,
              maxLength: 64,
              description:
                'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
            }),
          ),
          UserName: Type.Optional(
            Type.String({
              pattern: '[\\u0020-\\u00FF]+',
              minLength: 1,
              description:
                'The Amazon QuickSight user name that you want to create for the user you are registering.',
            }),
          ),
          CustomPermissionsName: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9+=,.@_-]+$',
              minLength: 1,
              maxLength: 64,
              description:
                '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
            }),
          ),
          ExternalLoginFederationProviderType: Type.Optional(
            Type.String({
              description:
                '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
            }),
          ),
          CustomFederationProviderUrl: Type.Optional(
            Type.String({
              description:
                'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            }),
          ),
          ExternalLoginId: Type.Optional(
            Type.String({
              description: 'The identity ID for a user in the external login provider.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestoreAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAnalysesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(AnalysisSearchFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'The structure for the search filters that you want to apply to your search. ',
          }),
          NextToken: Type.Optional(
            Type.String({
              description: 'A pagination token that can be used in a subsequent request.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'The maximum number of results to return.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchDashboardsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(DashboardSearchFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
          }),
          NextToken: Type.Optional(
            Type.String({
              description:
                'The token for the next set of results, or null if there are no more results.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'The maximum number of results to be returned per request.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchDataSetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(DataSetSearchFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The filters to apply to the search.',
          }),
          NextToken: Type.Optional(
            Type.String({
              description: 'A pagination token that can be used in a subsequent request.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'The maximum number of results to be returned per request.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchDataSourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(DataSourceSearchFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The filters to apply to the search.',
          }),
          NextToken: Type.Optional(
            Type.String({
              description: 'A pagination token that can be used in a subsequent request.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'The maximum number of results to be returned per request.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchFoldersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(FolderSearchFilterSchema, {
            maxItems: 100,
            description:
              'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
          }),
          NextToken: Type.Optional(
            Type.String({
              description:
                'The token for the next set of results, or null if there are no more results.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'The maximum number of results to be returned per request.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PreconditionNotMetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Array(GroupSearchFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'The structure for the search filters that you want to apply to your search.',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDashboardPublishedVersionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedUserEditionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedUserEditionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
          DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
          VersionNumber: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdatePublicSharingSettingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnsupportedPricingPlanException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPricingPlanExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PublicSharingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
