import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdHocFilteringOptionSchema,
  AmazonElasticsearchParametersSchema,
  AmazonOpenSearchParametersSchema,
  AnalysisDefaultsSchema,
  AnalysisSearchFilterSchema,
  AnalysisSourceTemplateSchema,
  AnonymousUserDashboardEmbeddingConfigurationSchema,
  AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
  AnonymousUserQSearchBarEmbeddingConfigurationSchema,
  ArnSchema,
  AthenaParametersSchema,
  AuroraParametersSchema,
  AuroraPostgreSqlParametersSchema,
  AwsIotAnalyticsParametersSchema,
  BooleanSchema,
  CalculatedFieldsSchema,
  CancelIngestionResponseSchema,
  ColumnConfigurationListSchema,
  ColumnGroupSchema,
  ColumnLevelPermissionRuleSchema,
  CopySourceArnSchema,
  CreateAccountCustomizationResponseSchema,
  CreateAnalysisResponseSchema,
  CreateDashboardResponseSchema,
  CreateDataSetResponseSchema,
  CreateDataSourceResponseSchema,
  CreateFolderMembershipResponseSchema,
  CreateFolderResponseSchema,
  CreateGroupMembershipResponseSchema,
  CreateGroupResponseSchema,
  CreateIAMPolicyAssignmentResponseSchema,
  CreateIngestionResponseSchema,
  CreateNamespaceResponseSchema,
  CreateRefreshScheduleResponseSchema,
  CreateTemplateAliasResponseSchema,
  CreateTemplateResponseSchema,
  CreateThemeAliasResponseSchema,
  CreateThemeResponseSchema,
  CredentialPairSchema,
  DashboardSearchFilterSchema,
  DashboardSourceTemplateSchema,
  DashboardVisualPublishOptionsSchema,
  DataColorPaletteSchema,
  DataPointDrillUpDownOptionSchema,
  DataPointMenuLabelOptionSchema,
  DataPointTooltipOptionSchema,
  DataSetConfigurationListSchema,
  DataSetIdentifierDeclarationListSchema,
  DataSetSearchFilterSchema,
  DataSourceSearchFilterSchema,
  DatabricksParametersSchema,
  DateTimeParameterListSchema,
  DecimalParameterListSchema,
  DeleteAccountCustomizationResponseSchema,
  DeleteAnalysisResponseSchema,
  DeleteDashboardResponseSchema,
  DeleteDataSetRefreshPropertiesResponseSchema,
  DeleteDataSetResponseSchema,
  DeleteDataSourceResponseSchema,
  DeleteFolderMembershipResponseSchema,
  DeleteFolderResponseSchema,
  DeleteGroupMembershipResponseSchema,
  DeleteGroupResponseSchema,
  DeleteIAMPolicyAssignmentResponseSchema,
  DeleteNamespaceResponseSchema,
  DeleteRefreshScheduleResponseSchema,
  DeleteTemplateAliasResponseSchema,
  DeleteTemplateResponseSchema,
  DeleteThemeAliasResponseSchema,
  DeleteThemeResponseSchema,
  DeleteUserByPrincipalIdResponseSchema,
  DeleteUserResponseSchema,
  DescribeAccountCustomizationResponseSchema,
  DescribeAccountSettingsResponseSchema,
  DescribeAnalysisDefinitionResponseSchema,
  DescribeAnalysisPermissionsResponseSchema,
  DescribeAnalysisResponseSchema,
  DescribeDashboardDefinitionResponseSchema,
  DescribeDashboardPermissionsResponseSchema,
  DescribeDashboardResponseSchema,
  DescribeDataSetPermissionsResponseSchema,
  DescribeDataSetRefreshPropertiesResponseSchema,
  DescribeDataSetResponseSchema,
  DescribeDataSourcePermissionsResponseSchema,
  DescribeDataSourceResponseSchema,
  DescribeFolderPermissionsResponseSchema,
  DescribeFolderResolvedPermissionsResponseSchema,
  DescribeFolderResponseSchema,
  DescribeGroupMembershipResponseSchema,
  DescribeGroupResponseSchema,
  DescribeIAMPolicyAssignmentResponseSchema,
  DescribeIngestionResponseSchema,
  DescribeIpRestrictionResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeRefreshScheduleResponseSchema,
  DescribeTemplateAliasResponseSchema,
  DescribeTemplateDefinitionResponseSchema,
  DescribeTemplatePermissionsResponseSchema,
  DescribeTemplateResponseSchema,
  DescribeThemeAliasResponseSchema,
  DescribeThemePermissionsResponseSchema,
  DescribeThemeResponseSchema,
  DescribeUserResponseSchema,
  ExasolParametersSchema,
  ExportToCSVOptionSchema,
  ExportWithHiddenFieldsOptionSchema,
  FieldFolderSchema,
  FilterGroupListSchema,
  FolderSearchFilterSchema,
  GenerateEmbedUrlForAnonymousUserResponseSchema,
  GenerateEmbedUrlForRegisteredUserResponseSchema,
  GetDashboardEmbedUrlResponseSchema,
  GetSessionEmbedUrlResponseSchema,
  GroupSearchFilterSchema,
  IdentityNameListSchema,
  IngestionTypeSchema,
  IntegerParameterListSchema,
  IpRestrictionRuleDescriptionSchema,
  JiraParametersSchema,
  ListAnalysesResponseSchema,
  ListDashboardVersionsResponseSchema,
  ListDashboardsResponseSchema,
  ListDataSetsResponseSchema,
  ListDataSourcesResponseSchema,
  ListFolderMembersResponseSchema,
  ListFoldersResponseSchema,
  ListGroupMembershipsResponseSchema,
  ListGroupsResponseSchema,
  ListIAMPolicyAssignmentsForUserResponseSchema,
  ListIAMPolicyAssignmentsResponseSchema,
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
  LogicalTableSchema,
  MariaDbParametersSchema,
  MySqlParametersSchema,
  NamespaceSchema,
  OracleParametersSchema,
  ParameterDeclarationListSchema,
  PhysicalTableSchema,
  PostgreSqlParametersSchema,
  PrestoParametersSchema,
  PutDataSetRefreshPropertiesResponseSchema,
  RdsParametersSchema,
  RedshiftParametersSchema,
  RefreshConfigurationSchema,
  RefreshFrequencySchema,
  RegisterUserResponseSchema,
  RegisteredUserDashboardEmbeddingConfigurationSchema,
  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
  ResourcePermissionSchema,
  RestoreAnalysisResponseSchema,
  RowLevelPermissionFormatVersionSchema,
  RowLevelPermissionPolicySchema,
  RowLevelPermissionTagRuleConfigurationListSchema,
  RowLevelPermissionTagRuleListSchema,
  S3ParametersSchema,
  SearchAnalysesResponseSchema,
  SearchDashboardsResponseSchema,
  SearchDataSetsResponseSchema,
  SearchDataSourcesResponseSchema,
  SearchFoldersResponseSchema,
  SearchGroupsResponseSchema,
  SecretArnSchema,
  ServiceNowParametersSchema,
  SessionTagSchema,
  SheetControlsOptionSchema,
  SheetDefinitionListSchema,
  SheetLayoutElementMaximizationOptionSchema,
  SheetStyleSchema,
  ShortRestrictiveResourceIdSchema,
  SnowflakeParametersSchema,
  SparkParametersSchema,
  SqlServerParametersSchema,
  StatusSchema,
  StringParameterListSchema,
  StringSchema,
  TagSchema,
  TemplateSourceAnalysisSchema,
  TemplateSourceTemplateSchema,
  TeradataParametersSchema,
  TimestampSchema,
  TwitterParametersSchema,
  TypographySchema,
  UIColorPaletteSchema,
  UpdateAccountCustomizationResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateAnalysisPermissionsResponseSchema,
  UpdateAnalysisResponseSchema,
  UpdateDashboardPermissionsResponseSchema,
  UpdateDashboardPublishedVersionResponseSchema,
  UpdateDashboardResponseSchema,
  UpdateDataSetPermissionsResponseSchema,
  UpdateDataSetResponseSchema,
  UpdateDataSourcePermissionsResponseSchema,
  UpdateDataSourceResponseSchema,
  UpdateFolderPermissionsResponseSchema,
  UpdateFolderResponseSchema,
  UpdateGroupResponseSchema,
  UpdateIAMPolicyAssignmentResponseSchema,
  UpdateIpRestrictionResponseSchema,
  UpdatePublicSharingSettingsResponseSchema,
  UpdateRefreshScheduleResponseSchema,
  UpdateTemplateAliasResponseSchema,
  UpdateTemplatePermissionsResponseSchema,
  UpdateTemplateResponseSchema,
  UpdateThemeAliasResponseSchema,
  UpdateThemePermissionsResponseSchema,
  UpdateThemeResponseSchema,
  UpdateUserResponseSchema,
  VisualAxisSortOptionSchema,
  VisualMenuOptionSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        IngestionId: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeIngestionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: t.procedure
    .input(
      type({
        DataSetId: 'string',
        IngestionId: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'IngestionType?': type("'INCREMENTAL_REFRESH' | 'FULL_REFRESH'").describe(
          'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
        ),
      }),
    )
    .output(CreateIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        IngestionId: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(CancelIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdCustomizations: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'namespace?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'resolved?': 'boolean',
      }),
    )
    .output(DescribeAccountCustomizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdCustomizations: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'namespace?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        AccountCustomization: type({
          'DefaultTheme?': type(ArnSchema).and(
            type('unknown').describe('The default theme for this Amazon QuickSight subscription.'),
          ),
          'DefaultEmailCustomizationTemplate?': type(ArnSchema).and(
            type('unknown').describe('The default email customization template.'),
          ),
        }).describe(
          'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
        ),
      }),
    )
    .output(UpdateAccountCustomizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdCustomizations: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'namespace?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        AccountCustomization: type({
          'DefaultTheme?': type(ArnSchema).and(
            type('unknown').describe('The default theme for this Amazon QuickSight subscription.'),
          ),
          'DefaultEmailCustomizationTemplate?': type(ArnSchema).and(
            type('unknown').describe('The default email customization template.'),
          ),
        }).describe(
          'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('A list of the tags that you want to attach to this resource.'),
      }),
    )
    .output(CreateAccountCustomizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdCustomizations: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'namespace?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteAccountCustomizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdAnalysesAnalysisId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdAnalysesAnalysisId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
          ),
        'Parameters?': type({
          'StringParameters?': type(StringParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of string.'),
          ),
          'IntegerParameters?': type(IntegerParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of integer.'),
          ),
          'DecimalParameters?': type(DecimalParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of decimal.'),
          ),
          'DateTimeParameters?': type(DateTimeParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of date-time.'),
          ),
        }).describe("A list of Amazon QuickSight parameters and the list's override values."),
        'SourceEntity?': type({
          'SourceTemplate?': type(AnalysisSourceTemplateSchema).and(
            type('unknown').describe('The source template for the source entity of the analysis.'),
          ),
        }).describe('The source entity of an analysis.'),
        'ThemeArn?': type('string').describe(
          "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        ),
        'Definition?': type({
          'DataSetIdentifierDeclarations?': type(DataSetIdentifierDeclarationListSchema).and(
            type('unknown').describe(
              'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe(
              'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
            ),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the analysis.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The definition of an analysis.'),
      }),
    )
    .output(UpdateAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdAnalysesAnalysisId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
          ),
        'Parameters?': type({
          'StringParameters?': type(StringParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of string.'),
          ),
          'IntegerParameters?': type(IntegerParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of integer.'),
          ),
          'DecimalParameters?': type(DecimalParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of decimal.'),
          ),
          'DateTimeParameters?': type(DateTimeParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of date-time.'),
          ),
        }).describe("A list of Amazon QuickSight parameters and the list's override values."),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe(
            '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
          ),
        'SourceEntity?': type({
          'SourceTemplate?': type(AnalysisSourceTemplateSchema).and(
            type('unknown').describe('The source template for the source entity of the analysis.'),
          ),
        }).describe('The source entity of an analysis.'),
        'ThemeArn?': type('string').describe(
          "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
          ),
        'Definition?': type({
          'DataSetIdentifierDeclarations?': type(DataSetIdentifierDeclarationListSchema).and(
            type('unknown').describe(
              'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe(
              'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
            ),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the analysis.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The definition of an analysis.'),
      }),
    )
    .output(CreateAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdAnalysesAnalysisId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'recovery-window-in-days?': 'number.integer >= 7 & number.integer <= 30',
        'force-delete-without-recovery?': 'boolean',
      }),
    )
    .output(DeleteAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboardsDashboardId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
        'alias-name?': type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDashboardsDashboardId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The display name of the dashboard.'),
        'SourceEntity?': type({
          'SourceTemplate?': type(DashboardSourceTemplateSchema).and(
            type('unknown').describe('Source template.'),
          ),
        }).describe('Dashboard source entity.'),
        'Parameters?': type({
          'StringParameters?': type(StringParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of string.'),
          ),
          'IntegerParameters?': type(IntegerParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of integer.'),
          ),
          'DecimalParameters?': type(DecimalParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of decimal.'),
          ),
          'DateTimeParameters?': type(DateTimeParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of date-time.'),
          ),
        }).describe("A list of Amazon QuickSight parameters and the list's override values."),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('A description for the first version of the dashboard being created.'),
        'DashboardPublishOptions?': type({
          'AdHocFilteringOption?': type(AdHocFilteringOptionSchema).and(
            type('unknown').describe('Ad hoc (one-time) filtering option.'),
          ),
          'ExportToCSVOption?': type(ExportToCSVOptionSchema).and(
            type('unknown').describe('Export to .csv option.'),
          ),
          'SheetControlsOption?': type(SheetControlsOptionSchema).and(
            type('unknown').describe('Sheet controls option.'),
          ),
          'VisualPublishOptions?': type(DashboardVisualPublishOptionsSchema).and(
            type('unknown').describe(
              'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
            ),
          ),
          'SheetLayoutElementMaximizationOption?': type(
            SheetLayoutElementMaximizationOptionSchema,
          ).and(type('unknown').describe('The sheet layout maximization options of a dashbaord.')),
          'VisualMenuOption?': type(VisualMenuOptionSchema).and(
            type('unknown').describe('The menu options of a visual in a dashboard.'),
          ),
          'VisualAxisSortOption?': type(VisualAxisSortOptionSchema).and(
            type('unknown').describe('The axis sort options of a dashboard.'),
          ),
          'ExportWithHiddenFieldsOption?': type(ExportWithHiddenFieldsOptionSchema).and(
            type('unknown').describe('Determines if hidden fields are exported with a dashboard.'),
          ),
          'DataPointDrillUpDownOption?': type(DataPointDrillUpDownOptionSchema).and(
            type('unknown').describe('The drill-down options of data points in a dashboard.'),
          ),
          'DataPointMenuLabelOption?': type(DataPointMenuLabelOptionSchema).and(
            type('unknown').describe('The data point menu label options of a dashboard.'),
          ),
          'DataPointTooltipOption?': type(DataPointTooltipOptionSchema).and(
            type('unknown').describe('The data point tool tip options of a dashboard.'),
          ),
        }).describe('Dashboard publish options.'),
        'ThemeArn?': type('string').describe(
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        ),
        'Definition?': type({
          'DataSetIdentifierDeclarations?': type(DataSetIdentifierDeclarationListSchema).and(
            type('unknown').describe(
              "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe('An array of sheet definitions for a dashboard.'),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the dashboard.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The contents of a dashboard.'),
      }),
    )
    .output(UpdateDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDashboardsDashboardId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The display name of the dashboard.'),
        'Parameters?': type({
          'StringParameters?': type(StringParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of string.'),
          ),
          'IntegerParameters?': type(IntegerParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of integer.'),
          ),
          'DecimalParameters?': type(DecimalParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of decimal.'),
          ),
          'DateTimeParameters?': type(DateTimeParameterListSchema).and(
            type('unknown').describe('The parameters that have a data type of date-time.'),
          ),
        }).describe("A list of Amazon QuickSight parameters and the list's override values."),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe(
            '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
          ),
        'SourceEntity?': type({
          'SourceTemplate?': type(DashboardSourceTemplateSchema).and(
            type('unknown').describe('Source template.'),
          ),
        }).describe('Dashboard source entity.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
          ),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('A description for the first version of the dashboard being created.'),
        'DashboardPublishOptions?': type({
          'AdHocFilteringOption?': type(AdHocFilteringOptionSchema).and(
            type('unknown').describe('Ad hoc (one-time) filtering option.'),
          ),
          'ExportToCSVOption?': type(ExportToCSVOptionSchema).and(
            type('unknown').describe('Export to .csv option.'),
          ),
          'SheetControlsOption?': type(SheetControlsOptionSchema).and(
            type('unknown').describe('Sheet controls option.'),
          ),
          'VisualPublishOptions?': type(DashboardVisualPublishOptionsSchema).and(
            type('unknown').describe(
              'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
            ),
          ),
          'SheetLayoutElementMaximizationOption?': type(
            SheetLayoutElementMaximizationOptionSchema,
          ).and(type('unknown').describe('The sheet layout maximization options of a dashbaord.')),
          'VisualMenuOption?': type(VisualMenuOptionSchema).and(
            type('unknown').describe('The menu options of a visual in a dashboard.'),
          ),
          'VisualAxisSortOption?': type(VisualAxisSortOptionSchema).and(
            type('unknown').describe('The axis sort options of a dashboard.'),
          ),
          'ExportWithHiddenFieldsOption?': type(ExportWithHiddenFieldsOptionSchema).and(
            type('unknown').describe('Determines if hidden fields are exported with a dashboard.'),
          ),
          'DataPointDrillUpDownOption?': type(DataPointDrillUpDownOptionSchema).and(
            type('unknown').describe('The drill-down options of data points in a dashboard.'),
          ),
          'DataPointMenuLabelOption?': type(DataPointMenuLabelOptionSchema).and(
            type('unknown').describe('The data point menu label options of a dashboard.'),
          ),
          'DataPointTooltipOption?': type(DataPointTooltipOptionSchema).and(
            type('unknown').describe('The data point tool tip options of a dashboard.'),
          ),
        }).describe('Dashboard publish options.'),
        'ThemeArn?': type('string').describe(
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        ),
        'Definition?': type({
          'DataSetIdentifierDeclarations?': type(DataSetIdentifierDeclarationListSchema).and(
            type('unknown').describe(
              "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe('An array of sheet definitions for a dashboard.'),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the dashboard.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The contents of a dashboard.'),
      }),
    )
    .output(CreateDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDashboardsDashboardId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
      }),
    )
    .output(DeleteDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSets: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDataSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDataSets: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: type('string').describe(
          'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The display name for the dataset.'),
        PhysicalTableMap: type({ '[string]': PhysicalTableSchema }).describe(
          'Declares the physical tables that are available in the underlying data sources.',
        ),
        'LogicalTableMap?': type({ '[string]': LogicalTableSchema }).describe(
          'Configures the combination and transformation of the data from the physical tables.',
        ),
        ImportMode: type("'SPICE' | 'DIRECT_QUERY'").describe(
          'Indicates whether you want to import the data into SPICE.',
        ),
        'ColumnGroups?': type(type(ColumnGroupSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          ),
        'FieldFolders?': type({ '[string]': FieldFolderSchema }).describe(
          'The folder that contains fields and nested subfolders for your dataset.',
        ),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A list of resource permissions on the dataset.'),
        'RowLevelPermissionDataSet?': type({
          'Namespace?': type(NamespaceSchema).and(
            type('unknown').describe(
              'The namespace associated with the dataset that contains permissions for RLS.',
            ),
          ),
          'Arn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
            ),
          ),
          'PermissionPolicy?': type(RowLevelPermissionPolicySchema).and(
            type('unknown').describe(
              'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
            ),
          ),
          'FormatVersion?': type(RowLevelPermissionFormatVersionSchema).and(
            type('unknown').describe(
              '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
            ),
          ),
          'Status?': type(StatusSchema).and(
            type('unknown').describe(
              'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
            ),
          ),
        }).describe(
          '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
        ),
        'RowLevelPermissionTagConfiguration?': type({
          'Status?': type(StatusSchema).and(
            type('unknown').describe(
              'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
            ),
          ),
          'TagRules?': type(RowLevelPermissionTagRuleListSchema).and(
            type('unknown').describe(
              'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
            ),
          ),
          'TagRuleConfigurations?': type(RowLevelPermissionTagRuleConfigurationListSchema).and(
            type('unknown').describe(
              'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
            ),
          ),
        }).describe('The configuration of tags on a dataset to set row-level security. '),
        'ColumnLevelPermissionRules?': type(type(ColumnLevelPermissionRuleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
          ),
        'DataSetUsageConfiguration?': type({
          'DisableUseAsDirectQuerySource?': type(BooleanSchema).and(
            type('unknown').describe(
              'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
            ),
          ),
          'DisableUseAsImportedSource?': type(BooleanSchema).and(
            type('unknown').describe(
              "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
            ),
          ),
        }).describe(
          'The usage configuration to apply to child datasets that reference this dataset as a source.',
        ),
      }),
    )
    .output(CreateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSources: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDataSources: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: type('string').describe(
          'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A display name for the data source.'),
        Type: type
          .enumerated(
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
          )
          .describe(
            '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
          ),
        'DataSourceParameters?': type({
          'AmazonElasticsearchParameters?': type(AmazonElasticsearchParametersSchema).and(
            type('unknown').describe('The parameters for OpenSearch.'),
          ),
          'AthenaParameters?': type(AthenaParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Athena.'),
          ),
          'AuroraParameters?': type(AuroraParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Aurora MySQL.'),
          ),
          'AuroraPostgreSqlParameters?': type(AuroraPostgreSqlParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Aurora.'),
          ),
          'AwsIotAnalyticsParameters?': type(AwsIotAnalyticsParametersSchema).and(
            type('unknown').describe('The parameters for IoT Analytics.'),
          ),
          'JiraParameters?': type(JiraParametersSchema).and(
            type('unknown').describe('The parameters for Jira.'),
          ),
          'MariaDbParameters?': type(MariaDbParametersSchema).and(
            type('unknown').describe('The parameters for MariaDB.'),
          ),
          'MySqlParameters?': type(MySqlParametersSchema).and(
            type('unknown').describe('The parameters for MySQL.'),
          ),
          'OracleParameters?': type(OracleParametersSchema).and(
            type('unknown').describe('The parameters for Oracle.'),
          ),
          'PostgreSqlParameters?': type(PostgreSqlParametersSchema).and(
            type('unknown').describe('The parameters for PostgreSQL.'),
          ),
          'PrestoParameters?': type(PrestoParametersSchema).and(
            type('unknown').describe('The parameters for Presto.'),
          ),
          'RdsParameters?': type(RdsParametersSchema).and(
            type('unknown').describe('The parameters for Amazon RDS.'),
          ),
          'RedshiftParameters?': type(RedshiftParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Redshift.'),
          ),
          'S3Parameters?': type(S3ParametersSchema).and(
            type('unknown').describe('The parameters for S3.'),
          ),
          'ServiceNowParameters?': type(ServiceNowParametersSchema).and(
            type('unknown').describe('The parameters for ServiceNow.'),
          ),
          'SnowflakeParameters?': type(SnowflakeParametersSchema).and(
            type('unknown').describe('The parameters for Snowflake.'),
          ),
          'SparkParameters?': type(SparkParametersSchema).and(
            type('unknown').describe('The parameters for Spark.'),
          ),
          'SqlServerParameters?': type(SqlServerParametersSchema).and(
            type('unknown').describe('The parameters for SQL Server.'),
          ),
          'TeradataParameters?': type(TeradataParametersSchema).and(
            type('unknown').describe('The parameters for Teradata.'),
          ),
          'TwitterParameters?': type(TwitterParametersSchema).and(
            type('unknown').describe('The parameters for Twitter.'),
          ),
          'AmazonOpenSearchParameters?': type(AmazonOpenSearchParametersSchema).and(
            type('unknown').describe('The parameters for OpenSearch.'),
          ),
          'ExasolParameters?': type(ExasolParametersSchema).and(
            type('unknown').describe('The parameters for Exasol.'),
          ),
          'DatabricksParameters?': type(DatabricksParametersSchema).and(
            type('unknown').describe(
              'The required parameters that are needed to connect to a Databricks data source.',
            ),
          ),
        }).describe(
          'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        ),
        'Credentials?': type({
          'CredentialPair?': type(CredentialPairSchema).and(
            type('unknown').describe(
              'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
            ),
          ),
          'CopySourceArn?': type(CopySourceArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
            ),
          ),
          'SecretArn?': type(SecretArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
            ),
          ),
        }).describe(
          'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        ),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A list of resource permissions on the data source.'),
        'VpcConnectionProperties?': type({
          'VpcConnectionArn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) for the VPC connection.'),
          ),
        }).describe('VPC connection properties.'),
        'SslProperties?': type({
          'DisableSsl?': type(BooleanSchema).and(
            type('unknown').describe('A Boolean option to control whether SSL should be disabled.'),
          ),
        }).describe(
          'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
          ),
      }),
    )
    .output(CreateDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdFoldersFolderId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdFoldersFolderId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The name of the folder.'),
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdFoldersFolderId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The name of the folder.'),
        'FolderType?': type("'SHARED'").describe(
          'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
        ),
        'ParentFolderArn?': type('string').describe(
          '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
        ),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe(
            '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Tags for the folder.'),
      }),
    )
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdFoldersFolderId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DeleteFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        MemberId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        MemberType: "'DASHBOARD' | 'ANALYSIS' | 'DATASET'",
      }),
    )
    .output(CreateFolderMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        MemberId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        MemberType: "'DASHBOARD' | 'ANALYSIS' | 'DATASET'",
      }),
    )
    .output(DeleteFolderMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceGroups: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdNamespacesNamespaceGroups: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('A name for the group that you want to create.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('A description for the group that you want to create.'),
      }),
    )
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: t.procedure
    .input(
      type({
        MemberName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeGroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: t.procedure
    .input(
      type({
        MemberName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(CreateGroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: t.procedure
    .input(
      type({
        MemberName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteGroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        AssignmentName: type('string')
          .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
          ),
        AssignmentStatus: type("'ENABLED' | 'DRAFT' | 'DISABLED'").describe(
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        ),
        'PolicyArn?': type('string').describe(
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        ),
        'Identities?': type({ '[string]': IdentityNameListSchema }).describe(
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        ),
      }),
    )
    .output(CreateIAMPolicyAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name that you want to use to describe the new namespace.'),
        IdentityStore: type("'QUICKSIGHT'").describe(
          'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe("The tags that you want to associate with the namespace that you're creating."),
      }),
    )
    .output(CreateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(ListRefreshSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: t.procedure
    .input(
      type({
        DataSetId: 'string',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Schedule: type({
          'ScheduleId?': type(StringSchema).and(
            type('unknown').describe('An identifier for the refresh schedule.'),
          ),
          'ScheduleFrequency?': type(RefreshFrequencySchema).and(
            type('unknown').describe('The frequency for the refresh schedule.'),
          ),
          'StartAfterDateTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
            ),
          ),
          'RefreshType?': type(IngestionTypeSchema).and(
            type('unknown').describe(
              '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'Arn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
          ),
        }).describe('The refresh schedule of a dataset.'),
      }),
    )
    .output(UpdateRefreshScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: t.procedure
    .input(
      type({
        DataSetId: 'string',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Schedule: type({
          'ScheduleId?': type(StringSchema).and(
            type('unknown').describe('An identifier for the refresh schedule.'),
          ),
          'ScheduleFrequency?': type(RefreshFrequencySchema).and(
            type('unknown').describe('The frequency for the refresh schedule.'),
          ),
          'StartAfterDateTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
            ),
          ),
          'RefreshType?': type(IngestionTypeSchema).and(
            type('unknown').describe(
              '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'Arn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
          ),
        }).describe('The refresh schedule of a dataset.'),
      }),
    )
    .output(CreateRefreshScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
        'alias-name?': type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdTemplatesTemplateId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'SourceEntity?': type({
          'SourceAnalysis?': type(TemplateSourceAnalysisSchema).and(
            type('unknown').describe('The source analysis, if it is based on an analysis.'),
          ),
          'SourceTemplate?': type(TemplateSourceTemplateSchema).and(
            type('unknown').describe('The source template, if it is based on an template.'),
          ),
        }).describe('The source entity of the template.'),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
          ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name for the template.'),
        'Definition?': type({
          'DataSetConfigurations?': type(DataSetConfigurationListSchema).and(
            type('unknown').describe(
              'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe('An array of sheet definitions for a template.'),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the template.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The detailed definition of a template.'),
      }),
    )
    .output(UpdateTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdTemplatesTemplateId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('A display name for the template.'),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A list of resource permissions to be set on the template. '),
        'SourceEntity?': type({
          'SourceAnalysis?': type(TemplateSourceAnalysisSchema).and(
            type('unknown').describe('The source analysis, if it is based on an analysis.'),
          ),
          'SourceTemplate?': type(TemplateSourceTemplateSchema).and(
            type('unknown').describe('The source template, if it is based on an template.'),
          ),
        }).describe('The source entity of the template.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          ),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
          ),
        'Definition?': type({
          'DataSetConfigurations?': type(DataSetConfigurationListSchema).and(
            type('unknown').describe(
              'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
            ),
          ),
          'Sheets?': type(SheetDefinitionListSchema).and(
            type('unknown').describe('An array of sheet definitions for a template.'),
          ),
          'CalculatedFields?': type(CalculatedFieldsSchema).and(
            type('unknown').describe('An array of calculated field definitions for the template.'),
          ),
          'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
            type('unknown').describe(
              '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
            ),
          ),
          'FilterGroups?': type(FilterGroupListSchema).and(
            type('unknown').describe(
              '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
            ),
          ),
          'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
            type('unknown').describe(
              " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
            ),
          ),
          'AnalysisDefaults?': AnalysisDefaultsSchema,
        }).describe('The detailed definition of a template.'),
      }),
    )
    .output(CreateTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdTemplatesTemplateId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
      }),
    )
    .output(DeleteTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeTemplateAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        TemplateVersionNumber: type('number.integer >= 1').describe(
          'The version number of the template.',
        ),
      }),
    )
    .output(UpdateTemplateAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        TemplateVersionNumber: type('number.integer >= 1').describe(
          'The version number of the template.',
        ),
      }),
    )
    .output(CreateTemplateAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DeleteTemplateAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemesThemeId: t.procedure
    .input(
      type({
        AwsAccountId: type('string').and(/^(aws|[0-9]{12})$/),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
        'alias-name?': type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeThemeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdThemesThemeId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name for the theme.'),
        BaseThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          ),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
          ),
        'Configuration?': type({
          'DataColorPalette?': type(DataColorPaletteSchema).and(
            type('unknown').describe('Color properties that apply to chart data colors.'),
          ),
          'UIColorPalette?': type(UIColorPaletteSchema).and(
            type('unknown').describe(
              'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
            ),
          ),
          'Sheet?': type(SheetStyleSchema).and(
            type('unknown').describe('Display options related to sheets.'),
          ),
          'Typography?': TypographySchema,
        }).describe(
          'The theme configuration. This configuration contains all of the display properties for a theme.',
        ),
      }),
    )
    .output(UpdateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdThemesThemeId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('A display name for the theme.'),
        BaseThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
          ),
        'VersionDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
          ),
        Configuration: type({
          'DataColorPalette?': type(DataColorPaletteSchema).and(
            type('unknown').describe('Color properties that apply to chart data colors.'),
          ),
          'UIColorPalette?': type(UIColorPaletteSchema).and(
            type('unknown').describe(
              'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
            ),
          ),
          'Sheet?': type(SheetStyleSchema).and(
            type('unknown').describe('Display options related to sheets.'),
          ),
          'Typography?': TypographySchema,
        }).describe(
          'The theme configuration. This configuration contains all of the display properties for a theme.',
        ),
        'Permissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A valid grouping of resource permissions to apply to the new theme. '),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
          ),
      }),
    )
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdThemesThemeId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
      }),
    )
    .output(DeleteThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemesThemeIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeThemeAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdThemesThemeIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        ThemeVersionNumber: type('number.integer >= 1').describe(
          'The version number of the theme that the alias should reference.',
        ),
      }),
    )
    .output(UpdateThemeAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdThemesThemeIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        ThemeVersionNumber: type('number.integer >= 1').describe(
          'The version number of the theme.',
        ),
      }),
    )
    .output(CreateThemeAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdThemesThemeIdAliasesAliasName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        AliasName: type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DeleteThemeAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(DescribeDataSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDataSetsDataSetId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The display name for the dataset.'),
        PhysicalTableMap: type({ '[string]': PhysicalTableSchema }).describe(
          'Declares the physical tables that are available in the underlying data sources.',
        ),
        'LogicalTableMap?': type({ '[string]': LogicalTableSchema }).describe(
          'Configures the combination and transformation of the data from the physical tables.',
        ),
        ImportMode: type("'SPICE' | 'DIRECT_QUERY'").describe(
          'Indicates whether you want to import the data into SPICE.',
        ),
        'ColumnGroups?': type(type(ColumnGroupSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          ),
        'FieldFolders?': type({ '[string]': FieldFolderSchema }).describe(
          'The folder that contains fields and nested subfolders for your dataset.',
        ),
        'RowLevelPermissionDataSet?': type({
          'Namespace?': type(NamespaceSchema).and(
            type('unknown').describe(
              'The namespace associated with the dataset that contains permissions for RLS.',
            ),
          ),
          'Arn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
            ),
          ),
          'PermissionPolicy?': type(RowLevelPermissionPolicySchema).and(
            type('unknown').describe(
              'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
            ),
          ),
          'FormatVersion?': type(RowLevelPermissionFormatVersionSchema).and(
            type('unknown').describe(
              '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
            ),
          ),
          'Status?': type(StatusSchema).and(
            type('unknown').describe(
              'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
            ),
          ),
        }).describe(
          '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
        ),
        'RowLevelPermissionTagConfiguration?': type({
          'Status?': type(StatusSchema).and(
            type('unknown').describe(
              'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
            ),
          ),
          'TagRules?': type(RowLevelPermissionTagRuleListSchema).and(
            type('unknown').describe(
              'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
            ),
          ),
          'TagRuleConfigurations?': type(RowLevelPermissionTagRuleConfigurationListSchema).and(
            type('unknown').describe(
              'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
            ),
          ),
        }).describe('The configuration of tags on a dataset to set row-level security. '),
        'ColumnLevelPermissionRules?': type(type(ColumnLevelPermissionRuleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          ),
        'DataSetUsageConfiguration?': type({
          'DisableUseAsDirectQuerySource?': type(BooleanSchema).and(
            type('unknown').describe(
              'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
            ),
          ),
          'DisableUseAsImportedSource?': type(BooleanSchema).and(
            type('unknown').describe(
              "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
            ),
          ),
        }).describe(
          'The usage configuration to apply to child datasets that reference this dataset as a source.',
        ),
      }),
    )
    .output(UpdateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDataSetsDataSetId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(DeleteDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(DescribeDataSetRefreshPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        DataSetRefreshProperties: type({
          'RefreshConfiguration?': type(RefreshConfigurationSchema).and(
            type('unknown').describe('The refresh configuration for a dataset.'),
          ),
        }).describe('The refresh properties of a dataset.'),
      }),
    )
    .output(PutDataSetRefreshPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(DeleteDataSetRefreshPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSourcesDataSourceId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: 'string',
      }),
    )
    .output(DescribeDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDataSourcesDataSourceId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: 'string',
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A display name for the data source.'),
        'DataSourceParameters?': type({
          'AmazonElasticsearchParameters?': type(AmazonElasticsearchParametersSchema).and(
            type('unknown').describe('The parameters for OpenSearch.'),
          ),
          'AthenaParameters?': type(AthenaParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Athena.'),
          ),
          'AuroraParameters?': type(AuroraParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Aurora MySQL.'),
          ),
          'AuroraPostgreSqlParameters?': type(AuroraPostgreSqlParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Aurora.'),
          ),
          'AwsIotAnalyticsParameters?': type(AwsIotAnalyticsParametersSchema).and(
            type('unknown').describe('The parameters for IoT Analytics.'),
          ),
          'JiraParameters?': type(JiraParametersSchema).and(
            type('unknown').describe('The parameters for Jira.'),
          ),
          'MariaDbParameters?': type(MariaDbParametersSchema).and(
            type('unknown').describe('The parameters for MariaDB.'),
          ),
          'MySqlParameters?': type(MySqlParametersSchema).and(
            type('unknown').describe('The parameters for MySQL.'),
          ),
          'OracleParameters?': type(OracleParametersSchema).and(
            type('unknown').describe('The parameters for Oracle.'),
          ),
          'PostgreSqlParameters?': type(PostgreSqlParametersSchema).and(
            type('unknown').describe('The parameters for PostgreSQL.'),
          ),
          'PrestoParameters?': type(PrestoParametersSchema).and(
            type('unknown').describe('The parameters for Presto.'),
          ),
          'RdsParameters?': type(RdsParametersSchema).and(
            type('unknown').describe('The parameters for Amazon RDS.'),
          ),
          'RedshiftParameters?': type(RedshiftParametersSchema).and(
            type('unknown').describe('The parameters for Amazon Redshift.'),
          ),
          'S3Parameters?': type(S3ParametersSchema).and(
            type('unknown').describe('The parameters for S3.'),
          ),
          'ServiceNowParameters?': type(ServiceNowParametersSchema).and(
            type('unknown').describe('The parameters for ServiceNow.'),
          ),
          'SnowflakeParameters?': type(SnowflakeParametersSchema).and(
            type('unknown').describe('The parameters for Snowflake.'),
          ),
          'SparkParameters?': type(SparkParametersSchema).and(
            type('unknown').describe('The parameters for Spark.'),
          ),
          'SqlServerParameters?': type(SqlServerParametersSchema).and(
            type('unknown').describe('The parameters for SQL Server.'),
          ),
          'TeradataParameters?': type(TeradataParametersSchema).and(
            type('unknown').describe('The parameters for Teradata.'),
          ),
          'TwitterParameters?': type(TwitterParametersSchema).and(
            type('unknown').describe('The parameters for Twitter.'),
          ),
          'AmazonOpenSearchParameters?': type(AmazonOpenSearchParametersSchema).and(
            type('unknown').describe('The parameters for OpenSearch.'),
          ),
          'ExasolParameters?': type(ExasolParametersSchema).and(
            type('unknown').describe('The parameters for Exasol.'),
          ),
          'DatabricksParameters?': type(DatabricksParametersSchema).and(
            type('unknown').describe(
              'The required parameters that are needed to connect to a Databricks data source.',
            ),
          ),
        }).describe(
          'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        ),
        'Credentials?': type({
          'CredentialPair?': type(CredentialPairSchema).and(
            type('unknown').describe(
              'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
            ),
          ),
          'CopySourceArn?': type(CopySourceArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
            ),
          ),
          'SecretArn?': type(SecretArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
            ),
          ),
        }).describe(
          'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        ),
        'VpcConnectionProperties?': type({
          'VpcConnectionArn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) for the VPC connection.'),
          ),
        }).describe('VPC connection properties.'),
        'SslProperties?': type({
          'DisableSsl?': type(BooleanSchema).and(
            type('unknown').describe('A Boolean option to control whether SSL should be disabled.'),
          ),
        }).describe(
          'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
        ),
      }),
    )
    .output(UpdateDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDataSourcesDataSourceId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: 'string',
      }),
    )
    .output(DeleteDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: t.procedure
    .input(
      type({
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: t.procedure
    .input(
      type({
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('The description for the group that you want to update.'),
      }),
    )
    .output(UpdateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: t.procedure
    .input(
      type({
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AssignmentName: type('string')
          .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteIAMPolicyAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespace: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespacesNamespace: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        ScheduleId: 'string',
      }),
    )
    .output(DescribeRefreshScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId: t.procedure
    .input(
      type({
        DataSetId: 'string',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ScheduleId: 'string',
      }),
    )
    .output(DeleteRefreshScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserName: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdNamespacesNamespaceUsersUserName: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Email: type('string').describe('The email address of the user that you want to update.'),
        Role: type(
          "'ADMIN' | 'AUTHOR' | 'READER' | 'RESTRICTED_AUTHOR' | 'RESTRICTED_READER'",
        ).describe(
          '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
        ),
        'CustomPermissionsName?': type('string')
          .and(/^[a-zA-Z0-9+=,.@_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
          ),
        'UnapplyCustomPermissions?': type('boolean').describe(
          "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
        ),
        'ExternalLoginFederationProviderType?': type('string').describe(
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
        ),
        'CustomFederationProviderUrl?': type('string').describe(
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        ),
        'ExternalLoginId?': type('string').describe(
          'The identity ID for a user in the external login provider.',
        ),
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespacesNamespaceUsersUserName: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalId: t.procedure
    .input(
      type({
        PrincipalId: 'string',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteUserByPrincipalIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdSettings: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DescribeAccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdSettings: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DefaultNamespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
          ),
        'NotificationEmail?': type('string').describe(
          'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
        ),
        'TerminationProtectionEnabled?': type('boolean').describe(
          "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
        ),
      }),
    )
    .output(UpdateAccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdAnalysesAnalysisIdDefinition: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeAnalysisDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdAnalysesAnalysisIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeAnalysisPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdAnalysesAnalysisIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'A structure that describes the permissions to add and the principal to add them to.',
          ),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'A structure that describes the permissions to remove and the principal to remove them from.',
          ),
      }),
    )
    .output(UpdateAnalysisPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboardsDashboardIdDefinition: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
        'alias-name?': type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeDashboardDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboardsDashboardIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeDashboardPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDashboardsDashboardIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('The permissions that you want to grant on this resource.'),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('The permissions that you want to revoke from this resource.'),
        'GrantLinkPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 2'))
          .describe('Grants link permissions to all users in a defined namespace.'),
        'RevokeLinkPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 2'))
          .describe('Revokes link permissions from all users in a defined namespace.'),
      }),
    )
    .output(UpdateDashboardPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
      }),
    )
    .output(DescribeDataSetPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDataSetsDataSetIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSetId: 'string',
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('The resource permissions that you want to grant to the dataset.'),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('The resource permissions that you want to revoke from the dataset.'),
      }),
    )
    .output(UpdateDataSetPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSourcesDataSourceIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: 'string',
      }),
    )
    .output(DescribeDataSourcePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdDataSourcesDataSourceIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DataSourceId: 'string',
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A list of resource permissions that you want to grant on the data source.'),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('A list of resource permissions that you want to revoke on the data source.'),
      }),
    )
    .output(UpdateDataSourcePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdFoldersFolderIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeFolderPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdFoldersFolderIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('The permissions that you want to grant on a resource.'),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('1 <= unknown[] <= 64'))
          .describe('The permissions that you want to revoke from a resource.'),
      }),
    )
    .output(UpdateFolderPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdFoldersFolderIdResolvedPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeFolderResolvedPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AssignmentName: type('string')
          .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeIAMPolicyAssignmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AssignmentName: type('string')
          .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'AssignmentStatus?': type("'ENABLED' | 'DRAFT' | 'DISABLED'").describe(
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        ),
        'PolicyArn?': type('string').describe(
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        ),
        'Identities?': type({ '[string]': IdentityNameListSchema }).describe(
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        ),
      }),
    )
    .output(UpdateIAMPolicyAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdIpRestriction: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DescribeIpRestrictionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdIpRestriction: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'IpRestrictionRuleMap?': type({ '[string]': IpRestrictionRuleDescriptionSchema }).describe(
          'A map that describes the updated IP rules with CIDR ranges and descriptions.',
        ),
        'Enabled?': type('boolean').describe(
          'A value that specifies whether IP rules are turned on.',
        ),
      }),
    )
    .output(UpdateIpRestrictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateIdDefinition: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'version-number?': 'number.integer >= 1',
        'alias-name?': type('string')
          .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeTemplateDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeTemplatePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdTemplatesTemplateIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('A list of resource permissions to be granted on the template. '),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('A list of resource permissions to be revoked from the template. '),
      }),
    )
    .output(UpdateTemplatePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemesThemeIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeThemePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdThemesThemeIdPermissions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'GrantPermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('A list of resource permissions to be granted for the theme.'),
        'RevokePermissions?': type(type(ResourcePermissionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('A list of resource permissions to be revoked from the theme.'),
      }),
    )
    .output(UpdateThemePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdEmbedUrlAnonymousUser: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'SessionLifetimeInMinutes?': type('number.integer >= 15 & number.integer <= 600').describe(
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        ),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
          ),
        'SessionTags?': type(type(SessionTagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        AuthorizedResourceArns: type(ArnSchema)
          .array()
          .describe(
            'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
          ),
        ExperienceConfiguration: type({
          'Dashboard?': type(AnonymousUserDashboardEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
            ),
          ),
          'DashboardVisual?': type(AnonymousUserDashboardVisualEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              'The type of embedding experience. In this case, Amazon QuickSight visuals.',
            ),
          ),
          'QSearchBar?': type(AnonymousUserQSearchBarEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              'The Q search bar that you want to use for anonymous user embedding.',
            ),
          ),
        }).describe(
          'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
        ),
        'AllowedDomains?': type(StringSchema)
          .array()
          .describe(
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
          ),
      }),
    )
    .output(GenerateEmbedUrlForAnonymousUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdEmbedUrlRegisteredUser: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'SessionLifetimeInMinutes?': type('number.integer >= 15 & number.integer <= 600').describe(
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        ),
        UserArn: type('string').describe('The Amazon Resource Name for the registered user.'),
        ExperienceConfiguration: type({
          'Dashboard?': type(RegisteredUserDashboardEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              'The configuration details for providing a dashboard embedding experience.',
            ),
          ),
          'QuickSightConsole?': type(
            RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
          ).and(
            type('unknown').describe(
              '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
            ),
          ),
          'QSearchBar?': type(RegisteredUserQSearchBarEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
          'DashboardVisual?': type(RegisteredUserDashboardVisualEmbeddingConfigurationSchema).and(
            type('unknown').describe(
              'The type of embedding experience. In this case, Amazon QuickSight visuals.',
            ),
          ),
        }).describe(
          '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
        ),
        'AllowedDomains?': type(StringSchema)
          .array()
          .describe(
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
          ),
      }),
    )
    .output(GenerateEmbedUrlForRegisteredUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsType: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'creds-type': "'IAM' | 'QUICKSIGHT' | 'ANONYMOUS'",
        'session-lifetime?': 'number.integer >= 15 & number.integer <= 600',
        'undo-redo-disabled?': 'boolean',
        'reset-disabled?': 'boolean',
        'state-persistence-enabled?': 'boolean',
        'user-arn?': 'string',
        'namespace?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'additional-dashboard-ids?': type(type(ShortRestrictiveResourceIdSchema).array()).and(
          type('1 <= unknown[] <= 20'),
        ),
      }),
    )
    .output(GetDashboardEmbedUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdSessionEmbedUrl: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'entry-point?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'session-lifetime?': 'number.integer >= 15 & number.integer <= 600',
        'user-arn?': 'string',
      }),
    )
    .output(GetSessionEmbedUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdAnalyses: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAnalysesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboardsDashboardIdVersions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDashboardVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDashboards: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDashboardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdFoldersFolderIdMembers: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        FolderId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListFolderMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdFolders: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembers: t.procedure
    .input(
      type({
        GroupName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(ListGroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'AssignmentStatus?': type("'ENABLED' | 'DRAFT' | 'DISABLED'").describe(
          'The status of the assignments.',
        ),
      }),
    )
    .output(ListIAMPolicyAssignmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignments: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        UserName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(ListIAMPolicyAssignmentsForUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdDataSetsDataSetIdIngestions: t.procedure
    .input(
      type({
        DataSetId: 'string',
        'next-token?': 'string',
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListIngestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespaces: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateIdAliases: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'next-token?': 'string',
        'max-result?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListTemplateAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplatesTemplateIdVersions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        TemplateId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListTemplateVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdTemplates: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-result?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemesThemeIdAliases: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'next-token?': 'string',
        'max-result?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListThemeAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemesThemeIdVersions: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ThemeId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListThemeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdThemes: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'type?': "'QUICKSIGHT' | 'CUSTOM' | 'ALL'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroups: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListUserGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAwsAccountIdNamespacesNamespaceUsers: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdNamespacesNamespaceUsers: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        IdentityType: type("'IAM' | 'QUICKSIGHT'").describe(
          '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
        ),
        Email: type('string').describe('The email address of the user that you want to register.'),
        UserRole: type(
          "'ADMIN' | 'AUTHOR' | 'READER' | 'RESTRICTED_AUTHOR' | 'RESTRICTED_READER'",
        ).describe(
          "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
        ),
        'IamArn?': type('string').describe(
          'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
        ),
        'SessionName?': type('string')
          .and(/[\w+=.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
          ),
        'UserName?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The Amazon QuickSight user name that you want to create for the user you are registering.',
          ),
        'CustomPermissionsName?': type('string')
          .and(/^[a-zA-Z0-9+=,.@_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
          ),
        'ExternalLoginFederationProviderType?': type('string').describe(
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
        ),
        'CustomFederationProviderUrl?': type('string').describe(
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        ),
        'ExternalLoginId?': type('string').describe(
          'The identity ID for a user in the external login provider.',
        ),
      }),
    )
    .output(RegisterUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdRestoreAnalysesAnalysisId: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        AnalysisId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(RestoreAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdSearchAnalyses: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Filters: type(type(AnalysisSearchFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The structure for the search filters that you want to apply to your search. '),
      }),
    )
    .output(SearchAnalysesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdSearchDashboards: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Filters: type(type(DashboardSearchFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
          ),
      }),
    )
    .output(SearchDashboardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdSearchDataSets: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Filters: type(type(DataSetSearchFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The filters to apply to the search.'),
      }),
    )
    .output(SearchDataSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdSearchDataSources: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Filters: type(type(DataSourceSearchFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The filters to apply to the search.'),
      }),
    )
    .output(SearchDataSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdSearchFolders: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        Filters: type(type(FolderSearchFilterSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
          ),
        'NextToken?': type('string').describe(
          'The token for the next set of results, or null if there are no more results.',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The maximum number of results to be returned per request.',
        ),
      }),
    )
    .output(SearchFoldersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAwsAccountIdNamespacesNamespaceGroupsSearch: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        Namespace: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Filters: type(type(GroupSearchFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The structure for the search filters that you want to apply to your search.'),
      }),
    )
    .output(SearchGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumber: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        DashboardId: type('string')
          .and(/[\w\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        VersionNumber: 'number.integer >= 1',
      }),
    )
    .output(UpdateDashboardPublishedVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAwsAccountIdPublicSharingSettings: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'PublicSharingEnabled?': type('boolean').describe(
          'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
        ),
      }),
    )
    .output(UpdatePublicSharingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
