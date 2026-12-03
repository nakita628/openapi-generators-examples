import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ArnSchema,
  TagSchema,
  StringSchema,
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
  IdentityNameListSchema,
  RefreshFrequencySchema,
  TimestampSchema,
  IngestionTypeSchema,
  TemplateSourceAnalysisSchema,
  TemplateSourceTemplateSchema,
  DataSetConfigurationListSchema,
  DataColorPaletteSchema,
  UIColorPaletteSchema,
  SheetStyleSchema,
  TypographySchema,
  SessionTagSchema,
  AnonymousUserDashboardEmbeddingConfigurationSchema,
  AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
  AnonymousUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserDashboardEmbeddingConfigurationSchema,
  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
  ShortRestrictiveResourceIdSchema,
  RefreshConfigurationSchema,
  AnalysisSearchFilterSchema,
  DashboardSearchFilterSchema,
  DataSetSearchFilterSchema,
  DataSourceSearchFilterSchema,
  FolderSearchFilterSchema,
  GroupSearchFilterSchema,
  IpRestrictionRuleDescriptionSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
        IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    tbValidator(
      'param',
      Type.Object({
        DataSetId: Type.String(),
        IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        IngestionType: Type.Optional(
          Type.Union([Type.Literal('INCREMENTAL_REFRESH'), Type.Literal('FULL_REFRESH')], {
            description:
              'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
        IngestionId: Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/customizations',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/customizations',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/customizations',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/customizations',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 })),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
              description: "A list of Amazon QuickSight parameters and the list's override values.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
              description: "A list of Amazon QuickSight parameters and the list's override values.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
              description: "A list of Amazon QuickSight parameters and the list's override values.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
              description: "A list of Amazon QuickSight parameters and the list's override values.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
            description: 'The folder that contains fields and nested subfolders for your dataset.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({ minLength: 1, maxLength: 200, description: 'The name of the folder.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    tbValidator(
      'param',
      Type.Object({
        MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    tbValidator(
      'param',
      Type.Object({
        MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    tbValidator(
      'param',
      Type.Object({
        MemberName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 256 }),
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    tbValidator(
      'param',
      Type.Object({
        DataSetId: Type.String(),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    tbValidator(
      'param',
      Type.Object({
        DataSetId: Type.String(),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        SourceEntity: Type.Optional(
          Type.Object(
            {
              SourceAnalysis: Type.Optional(
                Type.Intersect([
                  TemplateSourceAnalysisSchema,
                  Type.Any({ description: 'The source analysis, if it is based on an analysis.' }),
                ]),
              ),
              SourceTemplate: Type.Optional(
                Type.Intersect([
                  TemplateSourceTemplateSchema,
                  Type.Any({ description: 'The source template, if it is based on an template.' }),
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
          Type.String({ minLength: 1, maxLength: 2048, description: 'The name for the template.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
                  Type.Any({ description: 'The source analysis, if it is based on an analysis.' }),
                ]),
              ),
              SourceTemplate: Type.Optional(
                Type.Intersect([
                  TemplateSourceTemplateSchema,
                  Type.Any({ description: 'The source template, if it is based on an template.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        TemplateVersionNumber: Type.Integer({
          minimum: 1,
          description: 'The version number of the template.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        TemplateVersionNumber: Type.Integer({
          minimum: 1,
          description: 'The version number of the template.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^(aws|[0-9]{12})$' }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        ThemeVersionNumber: Type.Integer({
          minimum: 1,
          description: 'The version number of the theme that the alias should reference.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        ThemeVersionNumber: Type.Integer({
          minimum: 1,
          description: 'The version number of the theme.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
            description: 'The folder that contains fields and nested subfolders for your dataset.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSourceId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSourceId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSourceId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    tbValidator(
      'param',
      Type.Object({
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    tbValidator(
      'param',
      Type.Object({
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    tbValidator(
      'param',
      Type.Object({
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespace/:Namespace/iam-policy-assignments/:AssignmentName',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AssignmentName: Type.String({
          pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
          minLength: 1,
        }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
        ScheduleId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    tbValidator(
      'param',
      Type.Object({
        DataSetId: Type.String(),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ScheduleId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    tbValidator(
      'param',
      Type.Object({
        UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    tbValidator(
      'param',
      Type.Object({
        UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    tbValidator(
      'param',
      Type.Object({
        UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/user-principals/:PrincipalId',
    tbValidator(
      'param',
      Type.Object({
        PrincipalId: Type.String(),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/settings',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/settings',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/definition',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/definition',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSourceId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DataSourceId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/resolved-permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AssignmentName: Type.String({
          pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
          minLength: 1,
        }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AssignmentName: Type.String({
          pattern: '(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$',
          minLength: 1,
        }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/ip-restriction',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/ip-restriction',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/definition',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/anonymous-user',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/registered-user',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        SessionLifetimeInMinutes: Type.Optional(
          Type.Integer({
            minimum: 15,
            maximum: 600,
            description:
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
          }),
        ),
        UserArn: Type.String({ description: 'The Amazon Resource Name for the registered user.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/embed-url#creds-type',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/session-embed-url',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        DashboardId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/members',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        FolderId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members',
    tbValidator(
      'param',
      Type.Object({
        GroupName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        AssignmentStatus: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DRAFT'), Type.Literal('DISABLED')], {
            description: 'The status of the assignments.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/iam-policy-assignments',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions',
    tbValidator(
      'param',
      Type.Object({
        DataSetId: Type.String(),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/versions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        TemplateId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/versions',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ThemeId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/groups',
    tbValidator(
      'param',
      Type.Object({
        UserName: Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1 }),
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/restore/analyses/:AnalysisId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        AnalysisId: Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/analyses',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/dashboards',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sets',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sources',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/folders',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups-search',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        Namespace: Type.String({ pattern: '^[a-zA-Z0-9._-]*$', maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        Filters: Type.Array(GroupSearchFilterSchema, {
          minItems: 1,
          maxItems: 1,
          description:
            'The structure for the search filters that you want to apply to your search.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions/:VersionNumber',
    tbValidator(
      'param',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/public-sharing-settings',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        PublicSharingEnabled: Type.Optional(
          Type.Boolean({
            description:
              'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
