import { t, type UnwrapSchema } from 'elysia'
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
  ColumnConfigurationListSchema,
  ColumnGroupSchema,
  ColumnLevelPermissionRuleSchema,
  CopySourceArnSchema,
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
  ExasolParametersSchema,
  ExportToCSVOptionSchema,
  ExportWithHiddenFieldsOptionSchema,
  FieldFolderSchema,
  FilterGroupListSchema,
  FolderSearchFilterSchema,
  GroupSearchFilterSchema,
  IdentityNameListSchema,
  IngestionTypeSchema,
  IntegerParameterListSchema,
  IpRestrictionRuleDescriptionSchema,
  JiraParametersSchema,
  LogicalTableSchema,
  MariaDbParametersSchema,
  MySqlParametersSchema,
  NamespaceSchema,
  OracleParametersSchema,
  ParameterDeclarationListSchema,
  PhysicalTableSchema,
  PostgreSqlParametersSchema,
  PrestoParametersSchema,
  RdsParametersSchema,
  RedshiftParametersSchema,
  RefreshConfigurationSchema,
  RefreshFrequencySchema,
  RegisteredUserDashboardEmbeddingConfigurationSchema,
  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
  ResourcePermissionSchema,
  RowLevelPermissionFormatVersionSchema,
  RowLevelPermissionPolicySchema,
  RowLevelPermissionTagRuleConfigurationListSchema,
  RowLevelPermissionTagRuleListSchema,
  S3ParametersSchema,
  SecretArnSchema,
  ServiceNowParametersSchema,
  SessionTagSchema,
  SheetControlsOptionSchema,
  SheetDefinitionListSchema,
  SheetLayoutElementMaximizationOptionSchema,
  SheetStyleSchema,
  SnowflakeParametersSchema,
  SparkParametersSchema,
  SqlServerParametersSchema,
  StatusSchema,
  StringSchema,
  StringParameterListSchema,
  TagSchema,
  TemplateSourceAnalysisSchema,
  TemplateSourceTemplateSchema,
  TeradataParametersSchema,
  TimestampSchema,
  TwitterParametersSchema,
  TypographySchema,
  UIColorPaletteSchema,
  VisualAxisSortOptionSchema,
  VisualMenuOptionSchema,
} from '../../components/schemas'

export const AccountsModel = {
  DescribeIngestionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
    IngestionId: t.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeIngestionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIngestionParams: t.Object({
    DataSetId: t.String(),
    IngestionId: t.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateIngestionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIngestionBody: t.Object({
    IngestionType: t.Optional(
      t.UnionEnum(['INCREMENTAL_REFRESH', 'FULL_REFRESH'], {
        description:
          'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
        default: undefined,
      }),
    ),
  }),
  CancelIngestionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
    IngestionId: t.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
  }),
  CancelIngestionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAccountCustomizationParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DescribeAccountCustomizationQuery: t.Object({
    namespace: t.Optional(t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
    resolved: t.Optional(t.Boolean()),
  }),
  DescribeAccountCustomizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountCustomizationParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  UpdateAccountCustomizationQuery: t.Object({
    namespace: t.Optional(t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
  }),
  UpdateAccountCustomizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountCustomizationBody: t.Object({
    AccountCustomization: t.Object(
      {
        DefaultTheme: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        DefaultEmailCustomizationTemplate: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
      },
      {
        description:
          'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
      },
    ),
  }),
  CreateAccountCustomizationParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateAccountCustomizationQuery: t.Object({
    namespace: t.Optional(t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
  }),
  CreateAccountCustomizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccountCustomizationBody: t.Object({
    AccountCustomization: t.Object(
      {
        DefaultTheme: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        DefaultEmailCustomizationTemplate: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
      },
      {
        description:
          'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
      },
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description: 'A list of the tags that you want to attach to this resource.',
      }),
    ),
  }),
  DeleteAccountCustomizationParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DeleteAccountCustomizationQuery: t.Object({
    namespace: t.Optional(t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
  }),
  DeleteAccountCustomizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAnalysisParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnalysisParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnalysisBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
    }),
    Parameters: t.Optional(
      t.Object(
        {
          StringParameters: t.Optional(t.Intersect([StringParameterListSchema, t.Unknown()])),
          IntegerParameters: t.Optional(t.Intersect([IntegerParameterListSchema, t.Unknown()])),
          DecimalParameters: t.Optional(t.Intersect([DecimalParameterListSchema, t.Unknown()])),
          DateTimeParameters: t.Optional(t.Intersect([DateTimeParameterListSchema, t.Unknown()])),
        },
        { description: "A list of Amazon QuickSight parameters and the list's override values." },
      ),
    ),
    SourceEntity: t.Optional(
      t.Object(
        { SourceTemplate: t.Optional(t.Intersect([AnalysisSourceTemplateSchema, t.Unknown()])) },
        { description: 'The source entity of an analysis.' },
      ),
    ),
    ThemeArn: t.Optional(
      t.String({
        description:
          "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
      }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetIdentifierDeclarations: t.Optional(
            t.Intersect([DataSetIdentifierDeclarationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The definition of an analysis.' },
      ),
    ),
  }),
  CreateAnalysisParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  CreateAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAnalysisBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
    }),
    Parameters: t.Optional(
      t.Object(
        {
          StringParameters: t.Optional(t.Intersect([StringParameterListSchema, t.Unknown()])),
          IntegerParameters: t.Optional(t.Intersect([IntegerParameterListSchema, t.Unknown()])),
          DecimalParameters: t.Optional(t.Intersect([DecimalParameterListSchema, t.Unknown()])),
          DateTimeParameters: t.Optional(t.Intersect([DateTimeParameterListSchema, t.Unknown()])),
        },
        { description: "A list of Amazon QuickSight parameters and the list's override values." },
      ),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description:
          '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
      }),
    ),
    SourceEntity: t.Optional(
      t.Object(
        { SourceTemplate: t.Optional(t.Intersect([AnalysisSourceTemplateSchema, t.Unknown()])) },
        { description: 'The source entity of an analysis.' },
      ),
    ),
    ThemeArn: t.Optional(
      t.String({
        description:
          "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
      }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetIdentifierDeclarations: t.Optional(
            t.Intersect([DataSetIdentifierDeclarationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The definition of an analysis.' },
      ),
    ),
  }),
  DeleteAnalysisParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DeleteAnalysisQuery: t.Object({
    'recovery-window-in-days': t.Optional(t.Integer({ minimum: 7, maximum: 30 })),
    'force-delete-without-recovery': t.Optional(t.Boolean()),
  }),
  DeleteAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDashboardParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeDashboardQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'alias-name': t.Optional(
      t.String({ pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)', minLength: 1, maxLength: 2048 }),
    ),
  }),
  DescribeDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'The display name of the dashboard.',
    }),
    SourceEntity: t.Optional(
      t.Object(
        { SourceTemplate: t.Optional(t.Intersect([DashboardSourceTemplateSchema, t.Unknown()])) },
        { description: 'Dashboard source entity.' },
      ),
    ),
    Parameters: t.Optional(
      t.Object(
        {
          StringParameters: t.Optional(t.Intersect([StringParameterListSchema, t.Unknown()])),
          IntegerParameters: t.Optional(t.Intersect([IntegerParameterListSchema, t.Unknown()])),
          DecimalParameters: t.Optional(t.Intersect([DecimalParameterListSchema, t.Unknown()])),
          DateTimeParameters: t.Optional(t.Intersect([DateTimeParameterListSchema, t.Unknown()])),
        },
        { description: "A list of Amazon QuickSight parameters and the list's override values." },
      ),
    ),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description: 'A description for the first version of the dashboard being created.',
      }),
    ),
    DashboardPublishOptions: t.Optional(
      t.Object(
        {
          AdHocFilteringOption: t.Optional(t.Intersect([AdHocFilteringOptionSchema, t.Unknown()])),
          ExportToCSVOption: t.Optional(t.Intersect([ExportToCSVOptionSchema, t.Unknown()])),
          SheetControlsOption: t.Optional(t.Intersect([SheetControlsOptionSchema, t.Unknown()])),
          VisualPublishOptions: t.Optional(
            t.Intersect([DashboardVisualPublishOptionsSchema, t.Unknown()]),
          ),
          SheetLayoutElementMaximizationOption: t.Optional(
            t.Intersect([SheetLayoutElementMaximizationOptionSchema, t.Unknown()]),
          ),
          VisualMenuOption: t.Optional(t.Intersect([VisualMenuOptionSchema, t.Unknown()])),
          VisualAxisSortOption: t.Optional(t.Intersect([VisualAxisSortOptionSchema, t.Unknown()])),
          ExportWithHiddenFieldsOption: t.Optional(
            t.Intersect([ExportWithHiddenFieldsOptionSchema, t.Unknown()]),
          ),
          DataPointDrillUpDownOption: t.Optional(
            t.Intersect([DataPointDrillUpDownOptionSchema, t.Unknown()]),
          ),
          DataPointMenuLabelOption: t.Optional(
            t.Intersect([DataPointMenuLabelOptionSchema, t.Unknown()]),
          ),
          DataPointTooltipOption: t.Optional(
            t.Intersect([DataPointTooltipOptionSchema, t.Unknown()]),
          ),
        },
        { description: 'Dashboard publish options.' },
      ),
    ),
    ThemeArn: t.Optional(
      t.String({
        description:
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
      }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetIdentifierDeclarations: t.Optional(
            t.Intersect([DataSetIdentifierDeclarationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The contents of a dashboard.' },
      ),
    ),
  }),
  CreateDashboardParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  CreateDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDashboardBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'The display name of the dashboard.',
    }),
    Parameters: t.Optional(
      t.Object(
        {
          StringParameters: t.Optional(t.Intersect([StringParameterListSchema, t.Unknown()])),
          IntegerParameters: t.Optional(t.Intersect([IntegerParameterListSchema, t.Unknown()])),
          DecimalParameters: t.Optional(t.Intersect([DecimalParameterListSchema, t.Unknown()])),
          DateTimeParameters: t.Optional(t.Intersect([DateTimeParameterListSchema, t.Unknown()])),
        },
        { description: "A list of Amazon QuickSight parameters and the list's override values." },
      ),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description:
          '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
      }),
    ),
    SourceEntity: t.Optional(
      t.Object(
        { SourceTemplate: t.Optional(t.Intersect([DashboardSourceTemplateSchema, t.Unknown()])) },
        { description: 'Dashboard source entity.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
      }),
    ),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description: 'A description for the first version of the dashboard being created.',
      }),
    ),
    DashboardPublishOptions: t.Optional(
      t.Object(
        {
          AdHocFilteringOption: t.Optional(t.Intersect([AdHocFilteringOptionSchema, t.Unknown()])),
          ExportToCSVOption: t.Optional(t.Intersect([ExportToCSVOptionSchema, t.Unknown()])),
          SheetControlsOption: t.Optional(t.Intersect([SheetControlsOptionSchema, t.Unknown()])),
          VisualPublishOptions: t.Optional(
            t.Intersect([DashboardVisualPublishOptionsSchema, t.Unknown()]),
          ),
          SheetLayoutElementMaximizationOption: t.Optional(
            t.Intersect([SheetLayoutElementMaximizationOptionSchema, t.Unknown()]),
          ),
          VisualMenuOption: t.Optional(t.Intersect([VisualMenuOptionSchema, t.Unknown()])),
          VisualAxisSortOption: t.Optional(t.Intersect([VisualAxisSortOptionSchema, t.Unknown()])),
          ExportWithHiddenFieldsOption: t.Optional(
            t.Intersect([ExportWithHiddenFieldsOptionSchema, t.Unknown()]),
          ),
          DataPointDrillUpDownOption: t.Optional(
            t.Intersect([DataPointDrillUpDownOptionSchema, t.Unknown()]),
          ),
          DataPointMenuLabelOption: t.Optional(
            t.Intersect([DataPointMenuLabelOptionSchema, t.Unknown()]),
          ),
          DataPointTooltipOption: t.Optional(
            t.Intersect([DataPointTooltipOptionSchema, t.Unknown()]),
          ),
        },
        { description: 'Dashboard publish options.' },
      ),
    ),
    ThemeArn: t.Optional(
      t.String({
        description:
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
      }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetIdentifierDeclarations: t.Optional(
            t.Intersect([DataSetIdentifierDeclarationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The contents of a dashboard.' },
      ),
    ),
  }),
  DeleteDashboardParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DeleteDashboardQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  DeleteDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDataSetsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListDataSetsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSetParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSetBody: t.Object({
    DataSetId: t.String({
      description:
        'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    }),
    Name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'The display name for the dataset.',
    }),
    PhysicalTableMap: t.Record(t.String(), PhysicalTableSchema, {
      minProperties: 0,
      maxProperties: 32,
      description:
        'Declares the physical tables that are available in the underlying data sources.',
    }),
    LogicalTableMap: t.Optional(
      t.Record(t.String(), LogicalTableSchema, {
        minProperties: 1,
        maxProperties: 64,
        description:
          'Configures the combination and transformation of the data from the physical tables.',
      }),
    ),
    ImportMode: t.UnionEnum(['SPICE', 'DIRECT_QUERY'], {
      description: 'Indicates whether you want to import the data into SPICE.',
      default: undefined,
    }),
    ColumnGroups: t.Optional(
      t.Array(ColumnGroupSchema, {
        minItems: 1,
        maxItems: 8,
        description:
          'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
      }),
    ),
    FieldFolders: t.Optional(
      t.Record(t.String(), FieldFolderSchema, {
        description: 'The folder that contains fields and nested subfolders for your dataset.',
      }),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A list of resource permissions on the dataset.',
      }),
    ),
    RowLevelPermissionDataSet: t.Optional(
      t.Object(
        {
          Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
          Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          PermissionPolicy: t.Optional(t.Intersect([RowLevelPermissionPolicySchema, t.Unknown()])),
          FormatVersion: t.Optional(
            t.Intersect([RowLevelPermissionFormatVersionSchema, t.Unknown()]),
          ),
          Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
        },
      ),
    ),
    RowLevelPermissionTagConfiguration: t.Optional(
      t.Object(
        {
          Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
          TagRules: t.Optional(t.Intersect([RowLevelPermissionTagRuleListSchema, t.Unknown()])),
          TagRuleConfigurations: t.Optional(
            t.Intersect([RowLevelPermissionTagRuleConfigurationListSchema, t.Unknown()]),
          ),
        },
        { description: 'The configuration of tags on a dataset to set row-level security. ' },
      ),
    ),
    ColumnLevelPermissionRules: t.Optional(
      t.Array(ColumnLevelPermissionRuleSchema, {
        minItems: 1,
        description:
          'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
      }),
    ),
    DataSetUsageConfiguration: t.Optional(
      t.Object(
        {
          DisableUseAsDirectQuerySource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          DisableUseAsImportedSource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'The usage configuration to apply to child datasets that reference this dataset as a source.',
        },
      ),
    ),
  }),
  ListDataSourcesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListDataSourcesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSourceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSourceBody: t.Object({
    DataSourceId: t.String({
      description:
        'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
    }),
    Name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'A display name for the data source.',
    }),
    Type: t.UnionEnum(
      [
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
      ],
      {
        description:
          '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
        default: undefined,
      },
    ),
    DataSourceParameters: t.Optional(
      t.Object(
        {
          AmazonElasticsearchParameters: t.Optional(
            t.Intersect([AmazonElasticsearchParametersSchema, t.Unknown()]),
          ),
          AthenaParameters: t.Optional(t.Intersect([AthenaParametersSchema, t.Unknown()])),
          AuroraParameters: t.Optional(t.Intersect([AuroraParametersSchema, t.Unknown()])),
          AuroraPostgreSqlParameters: t.Optional(
            t.Intersect([AuroraPostgreSqlParametersSchema, t.Unknown()]),
          ),
          AwsIotAnalyticsParameters: t.Optional(
            t.Intersect([AwsIotAnalyticsParametersSchema, t.Unknown()]),
          ),
          JiraParameters: t.Optional(t.Intersect([JiraParametersSchema, t.Unknown()])),
          MariaDbParameters: t.Optional(t.Intersect([MariaDbParametersSchema, t.Unknown()])),
          MySqlParameters: t.Optional(t.Intersect([MySqlParametersSchema, t.Unknown()])),
          OracleParameters: t.Optional(t.Intersect([OracleParametersSchema, t.Unknown()])),
          PostgreSqlParameters: t.Optional(t.Intersect([PostgreSqlParametersSchema, t.Unknown()])),
          PrestoParameters: t.Optional(t.Intersect([PrestoParametersSchema, t.Unknown()])),
          RdsParameters: t.Optional(t.Intersect([RdsParametersSchema, t.Unknown()])),
          RedshiftParameters: t.Optional(t.Intersect([RedshiftParametersSchema, t.Unknown()])),
          S3Parameters: t.Optional(t.Intersect([S3ParametersSchema, t.Unknown()])),
          ServiceNowParameters: t.Optional(t.Intersect([ServiceNowParametersSchema, t.Unknown()])),
          SnowflakeParameters: t.Optional(t.Intersect([SnowflakeParametersSchema, t.Unknown()])),
          SparkParameters: t.Optional(t.Intersect([SparkParametersSchema, t.Unknown()])),
          SqlServerParameters: t.Optional(t.Intersect([SqlServerParametersSchema, t.Unknown()])),
          TeradataParameters: t.Optional(t.Intersect([TeradataParametersSchema, t.Unknown()])),
          TwitterParameters: t.Optional(t.Intersect([TwitterParametersSchema, t.Unknown()])),
          AmazonOpenSearchParameters: t.Optional(
            t.Intersect([AmazonOpenSearchParametersSchema, t.Unknown()]),
          ),
          ExasolParameters: t.Optional(t.Intersect([ExasolParametersSchema, t.Unknown()])),
          DatabricksParameters: t.Optional(t.Intersect([DatabricksParametersSchema, t.Unknown()])),
        },
        {
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        },
      ),
    ),
    Credentials: t.Optional(
      t.Object(
        {
          CredentialPair: t.Optional(t.Intersect([CredentialPairSchema, t.Unknown()])),
          CopySourceArn: t.Optional(t.Intersect([CopySourceArnSchema, t.Unknown()])),
          SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
        },
        {
          description:
            'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        },
      ),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A list of resource permissions on the data source.',
      }),
    ),
    VpcConnectionProperties: t.Optional(
      t.Object(
        { VpcConnectionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
        { description: 'VPC connection properties.' },
      ),
    ),
    SslProperties: t.Optional(
      t.Object(
        { DisableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
      }),
    ),
  }),
  DescribeFolderParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  DescribeFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFolderParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  UpdateFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFolderBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 200, description: 'The name of the folder.' }),
  }),
  CreateFolderParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  CreateFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFolderBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'The name of the folder.' }),
    ),
    FolderType: t.Optional(
      t.Literal('SHARED', {
        description:
          'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
      }),
    ),
    ParentFolderArn: t.Optional(
      t.String({
        description:
          '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
      }),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description:
          '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { minItems: 1, maxItems: 200, description: 'Tags for the folder.' }),
    ),
  }),
  DeleteFolderParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  DeleteFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFolderMembershipParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
    MemberId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
    MemberType: t.UnionEnum(['DASHBOARD', 'ANALYSIS', 'DATASET'], { default: undefined }),
  }),
  CreateFolderMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteFolderMembershipParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
    MemberId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
    MemberType: t.UnionEnum(['DASHBOARD', 'ANALYSIS', 'DATASET'], { default: undefined }),
  }),
  DeleteFolderMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGroupsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListGroupsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGroupParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  CreateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGroupBody: t.Object({
    GroupName: t.String({
      pattern: '[\\u0020-\\u00FF]+',
      minLength: 1,
      description: 'A name for the group that you want to create.',
    }),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description: 'A description for the group that you want to create.',
      }),
    ),
  }),
  DescribeGroupMembershipParams: t.Object({
    MemberName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DescribeGroupMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGroupMembershipParams: t.Object({
    MemberName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  CreateGroupMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteGroupMembershipParams: t.Object({
    MemberName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteGroupMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIAMPolicyAssignmentParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  CreateIAMPolicyAssignmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIAMPolicyAssignmentBody: t.Object({
    AssignmentName: t.String({
      pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
      minLength: 1,
      description:
        'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
    }),
    AssignmentStatus: t.UnionEnum(['ENABLED', 'DRAFT', 'DISABLED'], {
      description:
        "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
      default: undefined,
    }),
    PolicyArn: t.Optional(
      t.String({
        description:
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
      }),
    ),
    Identities: t.Optional(
      t.Record(t.String(), IdentityNameListSchema, {
        description:
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
      }),
    ),
  }),
  CreateNamespaceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNamespaceBody: t.Object({
    Namespace: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      maxLength: 64,
      description: 'The name that you want to use to describe the new namespace.',
    }),
    IdentityStore: t.Literal('QUICKSIGHT', {
      description:
        'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description: "The tags that you want to associate with the namespace that you're creating.",
      }),
    ),
  }),
  ListRefreshSchedulesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  ListRefreshSchedulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRefreshScheduleParams: t.Object({
    DataSetId: t.String(),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  UpdateRefreshScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRefreshScheduleBody: t.Object({
    Schedule: t.Object(
      {
        ScheduleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ScheduleFrequency: t.Optional(t.Intersect([RefreshFrequencySchema, t.Unknown()])),
        StartAfterDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        RefreshType: t.Optional(t.Intersect([IngestionTypeSchema, t.Unknown()])),
        Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
      },
      { description: 'The refresh schedule of a dataset.' },
    ),
  }),
  CreateRefreshScheduleParams: t.Object({
    DataSetId: t.String(),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateRefreshScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRefreshScheduleBody: t.Object({
    Schedule: t.Object(
      {
        ScheduleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ScheduleFrequency: t.Optional(t.Intersect([RefreshFrequencySchema, t.Unknown()])),
        StartAfterDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        RefreshType: t.Optional(t.Intersect([IngestionTypeSchema, t.Unknown()])),
        Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
      },
      { description: 'The refresh schedule of a dataset.' },
    ),
  }),
  DescribeTemplateParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeTemplateQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'alias-name': t.Optional(
      t.String({ pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)', minLength: 1, maxLength: 2048 }),
    ),
  }),
  DescribeTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplateParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplateBody: t.Object({
    SourceEntity: t.Optional(
      t.Object(
        {
          SourceAnalysis: t.Optional(t.Intersect([TemplateSourceAnalysisSchema, t.Unknown()])),
          SourceTemplate: t.Optional(t.Intersect([TemplateSourceTemplateSchema, t.Unknown()])),
        },
        { description: 'The source entity of the template.' },
      ),
    ),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description:
          'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
      }),
    ),
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 2048, description: 'The name for the template.' }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetConfigurations: t.Optional(
            t.Intersect([DataSetConfigurationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The detailed definition of a template.' },
      ),
    ),
  }),
  CreateTemplateParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  CreateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTemplateBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 2048, description: 'A display name for the template.' }),
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A list of resource permissions to be set on the template. ',
      }),
    ),
    SourceEntity: t.Optional(
      t.Object(
        {
          SourceAnalysis: t.Optional(t.Intersect([TemplateSourceAnalysisSchema, t.Unknown()])),
          SourceTemplate: t.Optional(t.Intersect([TemplateSourceTemplateSchema, t.Unknown()])),
        },
        { description: 'The source entity of the template.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
      }),
    ),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description:
          'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
      }),
    ),
    Definition: t.Optional(
      t.Object(
        {
          DataSetConfigurations: t.Optional(
            t.Intersect([DataSetConfigurationListSchema, t.Unknown()]),
          ),
          Sheets: t.Optional(t.Intersect([SheetDefinitionListSchema, t.Unknown()])),
          CalculatedFields: t.Optional(t.Intersect([CalculatedFieldsSchema, t.Unknown()])),
          ParameterDeclarations: t.Optional(
            t.Intersect([ParameterDeclarationListSchema, t.Unknown()]),
          ),
          FilterGroups: t.Optional(t.Intersect([FilterGroupListSchema, t.Unknown()])),
          ColumnConfigurations: t.Optional(
            t.Intersect([ColumnConfigurationListSchema, t.Unknown()]),
          ),
          AnalysisDefaults: t.Optional(AnalysisDefaultsSchema),
        },
        { description: 'The detailed definition of a template.' },
      ),
    ),
  }),
  DeleteTemplateParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DeleteTemplateQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  DeleteTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeTemplateAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  DescribeTemplateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplateAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  UpdateTemplateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplateAliasBody: t.Object({
    TemplateVersionNumber: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version number of the template.',
    }),
  }),
  CreateTemplateAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  CreateTemplateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTemplateAliasBody: t.Object({
    TemplateVersionNumber: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version number of the template.',
    }),
  }),
  DeleteTemplateAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  DeleteTemplateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeThemeParams: t.Object({
    AwsAccountId: t.String({ pattern: '^(aws|[0-9]{12})$' }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeThemeQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'alias-name': t.Optional(
      t.String({ pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)', minLength: 1, maxLength: 2048 }),
    ),
  }),
  DescribeThemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemeParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateThemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemeBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 2048, description: 'The name for the theme.' }),
    ),
    BaseThemeId: t.String({
      pattern: '[\\w\\-]+',
      minLength: 1,
      maxLength: 512,
      description:
        'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
    }),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description:
          "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
      }),
    ),
    Configuration: t.Optional(
      t.Object(
        {
          DataColorPalette: t.Optional(t.Intersect([DataColorPaletteSchema, t.Unknown()])),
          UIColorPalette: t.Optional(t.Intersect([UIColorPaletteSchema, t.Unknown()])),
          Sheet: t.Optional(t.Intersect([SheetStyleSchema, t.Unknown()])),
          Typography: t.Optional(TypographySchema),
        },
        {
          description:
            'The theme configuration. This configuration contains all of the display properties for a theme.',
        },
      ),
    ),
  }),
  CreateThemeParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  CreateThemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThemeBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 2048, description: 'A display name for the theme.' }),
    BaseThemeId: t.String({
      pattern: '[\\w\\-]+',
      minLength: 1,
      maxLength: 512,
      description:
        'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
    }),
    VersionDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description:
          "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
      }),
    ),
    Configuration: t.Object(
      {
        DataColorPalette: t.Optional(t.Intersect([DataColorPaletteSchema, t.Unknown()])),
        UIColorPalette: t.Optional(t.Intersect([UIColorPaletteSchema, t.Unknown()])),
        Sheet: t.Optional(t.Intersect([SheetStyleSchema, t.Unknown()])),
        Typography: t.Optional(TypographySchema),
      },
      {
        description:
          'The theme configuration. This configuration contains all of the display properties for a theme.',
      },
    ),
    Permissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A valid grouping of resource permissions to apply to the new theme. ',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
      }),
    ),
  }),
  DeleteThemeParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DeleteThemeQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  DeleteThemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeThemeAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  DescribeThemeAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemeAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  UpdateThemeAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemeAliasBody: t.Object({
    ThemeVersionNumber: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version number of the theme that the alias should reference.',
    }),
  }),
  CreateThemeAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  CreateThemeAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThemeAliasBody: t.Object({
    ThemeVersionNumber: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version number of the theme.',
    }),
  }),
  DeleteThemeAliasParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    AliasName: t.String({
      pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  DeleteThemeAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDataSetParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  DescribeDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  UpdateDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'The display name for the dataset.',
    }),
    PhysicalTableMap: t.Record(t.String(), PhysicalTableSchema, {
      minProperties: 0,
      maxProperties: 32,
      description:
        'Declares the physical tables that are available in the underlying data sources.',
    }),
    LogicalTableMap: t.Optional(
      t.Record(t.String(), LogicalTableSchema, {
        minProperties: 1,
        maxProperties: 64,
        description:
          'Configures the combination and transformation of the data from the physical tables.',
      }),
    ),
    ImportMode: t.UnionEnum(['SPICE', 'DIRECT_QUERY'], {
      description: 'Indicates whether you want to import the data into SPICE.',
      default: undefined,
    }),
    ColumnGroups: t.Optional(
      t.Array(ColumnGroupSchema, {
        minItems: 1,
        maxItems: 8,
        description:
          'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
      }),
    ),
    FieldFolders: t.Optional(
      t.Record(t.String(), FieldFolderSchema, {
        description: 'The folder that contains fields and nested subfolders for your dataset.',
      }),
    ),
    RowLevelPermissionDataSet: t.Optional(
      t.Object(
        {
          Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
          Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          PermissionPolicy: t.Optional(t.Intersect([RowLevelPermissionPolicySchema, t.Unknown()])),
          FormatVersion: t.Optional(
            t.Intersect([RowLevelPermissionFormatVersionSchema, t.Unknown()]),
          ),
          Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
        },
      ),
    ),
    RowLevelPermissionTagConfiguration: t.Optional(
      t.Object(
        {
          Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
          TagRules: t.Optional(t.Intersect([RowLevelPermissionTagRuleListSchema, t.Unknown()])),
          TagRuleConfigurations: t.Optional(
            t.Intersect([RowLevelPermissionTagRuleConfigurationListSchema, t.Unknown()]),
          ),
        },
        { description: 'The configuration of tags on a dataset to set row-level security. ' },
      ),
    ),
    ColumnLevelPermissionRules: t.Optional(
      t.Array(ColumnLevelPermissionRuleSchema, {
        minItems: 1,
        description:
          'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
      }),
    ),
    DataSetUsageConfiguration: t.Optional(
      t.Object(
        {
          DisableUseAsDirectQuerySource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          DisableUseAsImportedSource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'The usage configuration to apply to child datasets that reference this dataset as a source.',
        },
      ),
    ),
  }),
  DeleteDataSetParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  DeleteDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDataSetRefreshPropertiesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  DescribeDataSetRefreshPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDataSetRefreshPropertiesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  PutDataSetRefreshPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDataSetRefreshPropertiesBody: t.Object({
    DataSetRefreshProperties: t.Object(
      { RefreshConfiguration: t.Optional(t.Intersect([RefreshConfigurationSchema, t.Unknown()])) },
      { description: 'The refresh properties of a dataset.' },
    ),
  }),
  DeleteDataSetRefreshPropertiesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  DeleteDataSetRefreshPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDataSourceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSourceId: t.String(),
  }),
  DescribeDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSourceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSourceId: t.String(),
  }),
  UpdateDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSourceBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'A display name for the data source.',
    }),
    DataSourceParameters: t.Optional(
      t.Object(
        {
          AmazonElasticsearchParameters: t.Optional(
            t.Intersect([AmazonElasticsearchParametersSchema, t.Unknown()]),
          ),
          AthenaParameters: t.Optional(t.Intersect([AthenaParametersSchema, t.Unknown()])),
          AuroraParameters: t.Optional(t.Intersect([AuroraParametersSchema, t.Unknown()])),
          AuroraPostgreSqlParameters: t.Optional(
            t.Intersect([AuroraPostgreSqlParametersSchema, t.Unknown()]),
          ),
          AwsIotAnalyticsParameters: t.Optional(
            t.Intersect([AwsIotAnalyticsParametersSchema, t.Unknown()]),
          ),
          JiraParameters: t.Optional(t.Intersect([JiraParametersSchema, t.Unknown()])),
          MariaDbParameters: t.Optional(t.Intersect([MariaDbParametersSchema, t.Unknown()])),
          MySqlParameters: t.Optional(t.Intersect([MySqlParametersSchema, t.Unknown()])),
          OracleParameters: t.Optional(t.Intersect([OracleParametersSchema, t.Unknown()])),
          PostgreSqlParameters: t.Optional(t.Intersect([PostgreSqlParametersSchema, t.Unknown()])),
          PrestoParameters: t.Optional(t.Intersect([PrestoParametersSchema, t.Unknown()])),
          RdsParameters: t.Optional(t.Intersect([RdsParametersSchema, t.Unknown()])),
          RedshiftParameters: t.Optional(t.Intersect([RedshiftParametersSchema, t.Unknown()])),
          S3Parameters: t.Optional(t.Intersect([S3ParametersSchema, t.Unknown()])),
          ServiceNowParameters: t.Optional(t.Intersect([ServiceNowParametersSchema, t.Unknown()])),
          SnowflakeParameters: t.Optional(t.Intersect([SnowflakeParametersSchema, t.Unknown()])),
          SparkParameters: t.Optional(t.Intersect([SparkParametersSchema, t.Unknown()])),
          SqlServerParameters: t.Optional(t.Intersect([SqlServerParametersSchema, t.Unknown()])),
          TeradataParameters: t.Optional(t.Intersect([TeradataParametersSchema, t.Unknown()])),
          TwitterParameters: t.Optional(t.Intersect([TwitterParametersSchema, t.Unknown()])),
          AmazonOpenSearchParameters: t.Optional(
            t.Intersect([AmazonOpenSearchParametersSchema, t.Unknown()]),
          ),
          ExasolParameters: t.Optional(t.Intersect([ExasolParametersSchema, t.Unknown()])),
          DatabricksParameters: t.Optional(t.Intersect([DatabricksParametersSchema, t.Unknown()])),
        },
        {
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        },
      ),
    ),
    Credentials: t.Optional(
      t.Object(
        {
          CredentialPair: t.Optional(t.Intersect([CredentialPairSchema, t.Unknown()])),
          CopySourceArn: t.Optional(t.Intersect([CopySourceArnSchema, t.Unknown()])),
          SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
        },
        {
          description:
            'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
        },
      ),
    ),
    VpcConnectionProperties: t.Optional(
      t.Object(
        { VpcConnectionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
        { description: 'VPC connection properties.' },
      ),
    ),
    SslProperties: t.Optional(
      t.Object(
        { DisableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
        },
      ),
    ),
  }),
  DeleteDataSourceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSourceId: t.String(),
  }),
  DeleteDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeGroupParams: t.Object({
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DescribeGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGroupParams: t.Object({
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  UpdateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGroupBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 512,
        description: 'The description for the group that you want to update.',
      }),
    ),
  }),
  DeleteGroupParams: t.Object({
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIAMPolicyAssignmentParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AssignmentName: t.String({
      pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
      minLength: 1,
    }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteIAMPolicyAssignmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeNamespaceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DescribeNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteNamespaceParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRefreshScheduleParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
    ScheduleId: t.String(),
  }),
  DescribeRefreshScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRefreshScheduleParams: t.Object({
    DataSetId: t.String(),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ScheduleId: t.String(),
  }),
  DeleteRefreshScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeUserParams: t.Object({
    UserName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DescribeUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserParams: t.Object({
    UserName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserBody: t.Object({
    Email: t.String({ description: 'The email address of the user that you want to update.' }),
    Role: t.UnionEnum(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'], {
      description:
        '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
      default: undefined,
    }),
    CustomPermissionsName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+=,.@_-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
      }),
    ),
    UnapplyCustomPermissions: t.Optional(
      t.Boolean({
        description:
          "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
      }),
    ),
    ExternalLoginFederationProviderType: t.Optional(
      t.String({
        description:
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
      }),
    ),
    CustomFederationProviderUrl: t.Optional(
      t.String({
        description:
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
      }),
    ),
    ExternalLoginId: t.Optional(
      t.String({ description: 'The identity ID for a user in the external login provider.' }),
    ),
  }),
  DeleteUserParams: t.Object({
    UserName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUserByPrincipalIdParams: t.Object({
    PrincipalId: t.String(),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DeleteUserByPrincipalIdHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAccountSettingsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DescribeAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountSettingsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  UpdateAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountSettingsBody: t.Object({
    DefaultNamespace: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      maxLength: 64,
      description:
        'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
    }),
    NotificationEmail: t.Optional(
      t.String({
        description:
          'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
      }),
    ),
    TerminationProtectionEnabled: t.Optional(
      t.Boolean({
        description:
          "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
      }),
    ),
  }),
  DescribeAnalysisDefinitionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeAnalysisDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAnalysisPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeAnalysisPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnalysisPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateAnalysisPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnalysisPermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description:
          'A structure that describes the permissions to add and the principal to add them to.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description:
          'A structure that describes the permissions to remove and the principal to remove them from.',
      }),
    ),
  }),
  DescribeDashboardDefinitionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeDashboardDefinitionQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'alias-name': t.Optional(
      t.String({ pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)', minLength: 1, maxLength: 2048 }),
    ),
  }),
  DescribeDashboardDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDashboardPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeDashboardPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateDashboardPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardPermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'The permissions that you want to grant on this resource.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'The permissions that you want to revoke from this resource.',
      }),
    ),
    GrantLinkPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 2,
        description: 'Grants link permissions to all users in a defined namespace.',
      }),
    ),
    RevokeLinkPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 2,
        description: 'Revokes link permissions from all users in a defined namespace.',
      }),
    ),
  }),
  DescribeDataSetPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  DescribeDataSetPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSetId: t.String(),
  }),
  UpdateDataSetPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetPermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'The resource permissions that you want to grant to the dataset.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'The resource permissions that you want to revoke from the dataset.',
      }),
    ),
  }),
  DescribeDataSourcePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSourceId: t.String(),
  }),
  DescribeDataSourcePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSourcePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DataSourceId: t.String(),
  }),
  UpdateDataSourcePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSourcePermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A list of resource permissions that you want to grant on the data source.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'A list of resource permissions that you want to revoke on the data source.',
      }),
    ),
  }),
  DescribeFolderPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  DescribeFolderPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFolderPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  UpdateFolderPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFolderPermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'The permissions that you want to grant on a resource.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        minItems: 1,
        maxItems: 64,
        description: 'The permissions that you want to revoke from a resource.',
      }),
    ),
  }),
  DescribeFolderResolvedPermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  DescribeFolderResolvedPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIAMPolicyAssignmentParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AssignmentName: t.String({
      pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
      minLength: 1,
    }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  DescribeIAMPolicyAssignmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIAMPolicyAssignmentParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AssignmentName: t.String({
      pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
      minLength: 1,
    }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  UpdateIAMPolicyAssignmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIAMPolicyAssignmentBody: t.Object({
    AssignmentStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DRAFT', 'DISABLED'], {
        description:
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        default: undefined,
      }),
    ),
    PolicyArn: t.Optional(
      t.String({
        description:
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
      }),
    ),
    Identities: t.Optional(
      t.Record(t.String(), IdentityNameListSchema, {
        description:
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
      }),
    ),
  }),
  DescribeIpRestrictionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DescribeIpRestrictionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIpRestrictionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  UpdateIpRestrictionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIpRestrictionBody: t.Object({
    IpRestrictionRuleMap: t.Optional(
      t.Record(t.String(), IpRestrictionRuleDescriptionSchema, {
        description: 'A map that describes the updated IP rules with CIDR ranges and descriptions.',
      }),
    ),
    Enabled: t.Optional(
      t.Boolean({ description: 'A value that specifies whether IP rules are turned on.' }),
    ),
  }),
  DescribeTemplateDefinitionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeTemplateDefinitionQuery: t.Object({
    'version-number': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'alias-name': t.Optional(
      t.String({ pattern: '[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)', minLength: 1, maxLength: 2048 }),
    ),
  }),
  DescribeTemplateDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeTemplatePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeTemplatePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplatePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateTemplatePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTemplatePermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'A list of resource permissions to be granted on the template. ',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'A list of resource permissions to be revoked from the template. ',
      }),
    ),
  }),
  DescribeThemePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  DescribeThemePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemePermissionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  UpdateThemePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThemePermissionsBody: t.Object({
    GrantPermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'A list of resource permissions to be granted for the theme.',
      }),
    ),
    RevokePermissions: t.Optional(
      t.Array(ResourcePermissionSchema, {
        maxItems: 100,
        description: 'A list of resource permissions to be revoked from the theme.',
      }),
    ),
  }),
  GenerateEmbedUrlForAnonymousUserParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  GenerateEmbedUrlForAnonymousUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateEmbedUrlForAnonymousUserBody: t.Object({
    SessionLifetimeInMinutes: t.Optional(
      t.Integer({
        minimum: 15,
        maximum: 600,
        description:
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
      }),
    ),
    Namespace: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      maxLength: 64,
      description:
        'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
    }),
    SessionTags: t.Optional(
      t.Array(SessionTagSchema, {
        minItems: 1,
        maxItems: 50,
        description:
          '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
      }),
    ),
    AuthorizedResourceArns: t.Array(ArnSchema, {
      description:
        'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
    }),
    ExperienceConfiguration: t.Object(
      {
        Dashboard: t.Optional(
          t.Intersect([AnonymousUserDashboardEmbeddingConfigurationSchema, t.Unknown()]),
        ),
        DashboardVisual: t.Optional(
          t.Intersect([AnonymousUserDashboardVisualEmbeddingConfigurationSchema, t.Unknown()]),
        ),
        QSearchBar: t.Optional(
          t.Intersect([AnonymousUserQSearchBarEmbeddingConfigurationSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
      },
    ),
    AllowedDomains: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
      }),
    ),
  }),
  GenerateEmbedUrlForRegisteredUserParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  GenerateEmbedUrlForRegisteredUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateEmbedUrlForRegisteredUserBody: t.Object({
    SessionLifetimeInMinutes: t.Optional(
      t.Integer({
        minimum: 15,
        maximum: 600,
        description:
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
      }),
    ),
    UserArn: t.String({ description: 'The Amazon Resource Name for the registered user.' }),
    ExperienceConfiguration: t.Object(
      {
        Dashboard: t.Optional(
          t.Intersect([RegisteredUserDashboardEmbeddingConfigurationSchema, t.Unknown()]),
        ),
        QuickSightConsole: t.Optional(
          t.Intersect([RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema, t.Unknown()]),
        ),
        QSearchBar: t.Optional(
          t.Intersect([RegisteredUserQSearchBarEmbeddingConfigurationSchema, t.Unknown()]),
        ),
        DashboardVisual: t.Optional(
          t.Intersect([RegisteredUserDashboardVisualEmbeddingConfigurationSchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
      },
    ),
    AllowedDomains: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
      }),
    ),
  }),
  GetDashboardEmbedUrlParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  GetDashboardEmbedUrlQuery: t.Object({
    'creds-type': t.UnionEnum(['IAM', 'QUICKSIGHT', 'ANONYMOUS'], { default: undefined }),
    'session-lifetime': t.Optional(t.Integer({ minimum: 15, maximum: 600 })),
    'undo-redo-disabled': t.Optional(t.Boolean()),
    'reset-disabled': t.Optional(t.Boolean()),
    'state-persistence-enabled': t.Optional(t.Boolean()),
    'user-arn': t.Optional(t.String()),
    namespace: t.Optional(t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
    'additional-dashboard-ids': t.Optional(
      t.Array(t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }), {
        minItems: 1,
        maxItems: 20,
      }),
    ),
  }),
  GetDashboardEmbedUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSessionEmbedUrlParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  GetSessionEmbedUrlQuery: t.Object({
    'entry-point': t.Optional(t.String({ minLength: 1, maxLength: 1000 })),
    'session-lifetime': t.Optional(t.Integer({ minimum: 15, maximum: 600 })),
    'user-arn': t.Optional(t.String()),
  }),
  GetSessionEmbedUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnalysesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListAnalysesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDashboardVersionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  ListDashboardVersionsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDashboardVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDashboardsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListDashboardsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDashboardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFolderMembersParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    FolderId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
  }),
  ListFolderMembersQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListFolderMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFoldersParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListFoldersQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListFoldersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGroupMembershipsParams: t.Object({
    GroupName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListGroupMembershipsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListGroupMembershipsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIAMPolicyAssignmentsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListIAMPolicyAssignmentsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListIAMPolicyAssignmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIAMPolicyAssignmentsBody: t.Object({
    AssignmentStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DRAFT', 'DISABLED'], {
        description: 'The status of the assignments.',
        default: undefined,
      }),
    ),
  }),
  ListIAMPolicyAssignmentsForUserParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    UserName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListIAMPolicyAssignmentsForUserQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListIAMPolicyAssignmentsForUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIngestionsParams: t.Object({
    DataSetId: t.String(),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListIngestionsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListIngestionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListNamespacesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListNamespacesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNamespacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTemplateAliasesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  ListTemplateAliasesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-result': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTemplateAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTemplateVersionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    TemplateId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  ListTemplateVersionsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTemplatesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListTemplatesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-result': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThemeAliasesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  ListThemeAliasesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-result': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListThemeAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThemeVersionsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    ThemeId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  ListThemeVersionsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListThemeVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThemesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  ListThemesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    type: t.Optional(t.UnionEnum(['QUICKSIGHT', 'CUSTOM', 'ALL'], { default: undefined })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListThemesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListUserGroupsParams: t.Object({
    UserName: t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListUserGroupsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListUserGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListUsersParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  ListUsersQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterUserParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  RegisterUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterUserBody: t.Object({
    IdentityType: t.UnionEnum(['IAM', 'QUICKSIGHT'], {
      description:
        '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
      default: undefined,
    }),
    Email: t.String({ description: 'The email address of the user that you want to register.' }),
    UserRole: t.UnionEnum(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'], {
      description:
        "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
      default: undefined,
    }),
    IamArn: t.Optional(
      t.String({
        description:
          'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
      }),
    ),
    SessionName: t.Optional(
      t.String({
        pattern: '[\\w+=.@-]*',
        minLength: 2,
        maxLength: 64,
        description:
          'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
      }),
    ),
    UserName: t.Optional(
      t.String({
        pattern: '[\\u0020-\\u00FF]+',
        minLength: 1,
        description:
          'The Amazon QuickSight user name that you want to create for the user you are registering.',
      }),
    ),
    CustomPermissionsName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+=,.@_-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
      }),
    ),
    ExternalLoginFederationProviderType: t.Optional(
      t.String({
        description:
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
      }),
    ),
    CustomFederationProviderUrl: t.Optional(
      t.String({
        description:
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
      }),
    ),
    ExternalLoginId: t.Optional(
      t.String({ description: 'The identity ID for a user in the external login provider.' }),
    ),
  }),
  RestoreAnalysisParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    AnalysisId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
  }),
  RestoreAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchAnalysesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  SearchAnalysesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchAnalysesBody: t.Object({
    Filters: t.Array(AnalysisSearchFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The structure for the search filters that you want to apply to your search. ',
    }),
    NextToken: t.Optional(
      t.String({ description: 'A pagination token that can be used in a subsequent request.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return.',
      }),
    ),
  }),
  SearchDashboardsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  SearchDashboardsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchDashboardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchDashboardsBody: t.Object({
    Filters: t.Array(DashboardSearchFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description:
        'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
    }),
    NextToken: t.Optional(
      t.String({
        description: 'The token for the next set of results, or null if there are no more results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to be returned per request.',
      }),
    ),
  }),
  SearchDataSetsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  SearchDataSetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchDataSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchDataSetsBody: t.Object({
    Filters: t.Array(DataSetSearchFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The filters to apply to the search.',
    }),
    NextToken: t.Optional(
      t.String({ description: 'A pagination token that can be used in a subsequent request.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to be returned per request.',
      }),
    ),
  }),
  SearchDataSourcesParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  SearchDataSourcesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchDataSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchDataSourcesBody: t.Object({
    Filters: t.Array(DataSourceSearchFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The filters to apply to the search.',
    }),
    NextToken: t.Optional(
      t.String({ description: 'A pagination token that can be used in a subsequent request.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to be returned per request.',
      }),
    ),
  }),
  SearchFoldersParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  SearchFoldersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchFoldersBody: t.Object({
    Filters: t.Array(FolderSearchFilterSchema, {
      maxItems: 100,
      description:
        'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
    }),
    NextToken: t.Optional(
      t.String({
        description: 'The token for the next set of results, or null if there are no more results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to be returned per request.',
      }),
    ),
  }),
  SearchGroupsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    Namespace: t.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
  }),
  SearchGroupsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  SearchGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchGroupsBody: t.Object({
    Filters: t.Array(GroupSearchFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The structure for the search filters that you want to apply to your search.',
    }),
  }),
  UpdateDashboardPublishedVersionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
    DashboardId: t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
    VersionNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  UpdateDashboardPublishedVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePublicSharingSettingsParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  UpdatePublicSharingSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePublicSharingSettingsBody: t.Object({
    PublicSharingEnabled: t.Optional(
      t.Boolean({
        description:
          'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
      }),
    ),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
