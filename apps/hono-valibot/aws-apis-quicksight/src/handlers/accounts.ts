import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    sValidator(
      'param',
      v.object({
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          IngestionType: v.pipe(
            v.picklist(['INCREMENTAL_REFRESH', 'FULL_REFRESH']),
            v.description(
              'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/customizations',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/customizations',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AccountCustomization: v.pipe(
          v.partial(
            v.object({
              DefaultTheme: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The default theme for this Amazon QuickSight subscription.'),
                ),
              ]),
              DefaultEmailCustomizationTemplate: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The default email customization template.')),
              ]),
            }),
          ),
          v.description(
            'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/customizations',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AccountCustomization: v.pipe(
          v.partial(
            v.object({
              DefaultTheme: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The default theme for this Amazon QuickSight subscription.'),
                ),
              ]),
              DefaultEmailCustomizationTemplate: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The default email customization template.')),
              ]),
            }),
          ),
          v.description(
            'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description('A list of the tags that you want to attach to this resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/customizations',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  AnalysisSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template for the source entity of the analysis.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of an analysis.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    ),
                  ),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the analysis.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The definition of an analysis.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            ),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  AnalysisSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template for the source entity of the analysis.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of an analysis.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    ),
                  ),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the analysis.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The definition of an analysis.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'recovery-window-in-days': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 7, maximum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(7),
            v.maxValue(30),
          ),
          'force-delete-without-recovery': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'alias-name': v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The display name of the dashboard.'),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  DashboardSourceTemplateSchema,
                  v.pipe(v.any(), v.description('Source template.')),
                ]),
              }),
            ),
            v.description('Dashboard source entity.'),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the first version of the dashboard being created.'),
          ),
        ),
        DashboardPublishOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdHocFilteringOption: v.intersect([
                  AdHocFilteringOptionSchema,
                  v.pipe(v.any(), v.description('Ad hoc (one-time) filtering option.')),
                ]),
                ExportToCSVOption: v.intersect([
                  ExportToCSVOptionSchema,
                  v.pipe(v.any(), v.description('Export to .csv option.')),
                ]),
                SheetControlsOption: v.intersect([
                  SheetControlsOptionSchema,
                  v.pipe(v.any(), v.description('Sheet controls option.')),
                ]),
                VisualPublishOptions: v.intersect([
                  DashboardVisualPublishOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                ]),
                SheetLayoutElementMaximizationOption: v.intersect([
                  SheetLayoutElementMaximizationOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The sheet layout maximization options of a dashbaord.'),
                  ),
                ]),
                VisualMenuOption: v.intersect([
                  VisualMenuOptionSchema,
                  v.pipe(v.any(), v.description('The menu options of a visual in a dashboard.')),
                ]),
                VisualAxisSortOption: v.intersect([
                  VisualAxisSortOptionSchema,
                  v.pipe(v.any(), v.description('The axis sort options of a dashboard.')),
                ]),
                ExportWithHiddenFieldsOption: v.intersect([
                  ExportWithHiddenFieldsOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('Determines if hidden fields are exported with a dashboard.'),
                  ),
                ]),
                DataPointDrillUpDownOption: v.intersect([
                  DataPointDrillUpDownOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The drill-down options of data points in a dashboard.'),
                  ),
                ]),
                DataPointMenuLabelOption: v.intersect([
                  DataPointMenuLabelOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The data point menu label options of a dashboard.'),
                  ),
                ]),
                DataPointTooltipOption: v.intersect([
                  DataPointTooltipOptionSchema,
                  v.pipe(v.any(), v.description('The data point tool tip options of a dashboard.')),
                ]),
              }),
            ),
            v.description('Dashboard publish options.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a dashboard.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the dashboard.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The contents of a dashboard.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The display name of the dashboard.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
            ),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  DashboardSourceTemplateSchema,
                  v.pipe(v.any(), v.description('Source template.')),
                ]),
              }),
            ),
            v.description('Dashboard source entity.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
            ),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the first version of the dashboard being created.'),
          ),
        ),
        DashboardPublishOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdHocFilteringOption: v.intersect([
                  AdHocFilteringOptionSchema,
                  v.pipe(v.any(), v.description('Ad hoc (one-time) filtering option.')),
                ]),
                ExportToCSVOption: v.intersect([
                  ExportToCSVOptionSchema,
                  v.pipe(v.any(), v.description('Export to .csv option.')),
                ]),
                SheetControlsOption: v.intersect([
                  SheetControlsOptionSchema,
                  v.pipe(v.any(), v.description('Sheet controls option.')),
                ]),
                VisualPublishOptions: v.intersect([
                  DashboardVisualPublishOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                ]),
                SheetLayoutElementMaximizationOption: v.intersect([
                  SheetLayoutElementMaximizationOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The sheet layout maximization options of a dashbaord.'),
                  ),
                ]),
                VisualMenuOption: v.intersect([
                  VisualMenuOptionSchema,
                  v.pipe(v.any(), v.description('The menu options of a visual in a dashboard.')),
                ]),
                VisualAxisSortOption: v.intersect([
                  VisualAxisSortOptionSchema,
                  v.pipe(v.any(), v.description('The axis sort options of a dashboard.')),
                ]),
                ExportWithHiddenFieldsOption: v.intersect([
                  ExportWithHiddenFieldsOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('Determines if hidden fields are exported with a dashboard.'),
                  ),
                ]),
                DataPointDrillUpDownOption: v.intersect([
                  DataPointDrillUpDownOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The drill-down options of data points in a dashboard.'),
                  ),
                ]),
                DataPointMenuLabelOption: v.intersect([
                  DataPointMenuLabelOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The data point menu label options of a dashboard.'),
                  ),
                ]),
                DataPointTooltipOption: v.intersect([
                  DataPointTooltipOptionSchema,
                  v.pipe(v.any(), v.description('The data point tool tip options of a dashboard.')),
                ]),
              }),
            ),
            v.description('Dashboard publish options.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a dashboard.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the dashboard.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The contents of a dashboard.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DataSetId: v.pipe(
          v.string(),
          v.description(
            'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The display name for the dataset.'),
        ),
        PhysicalTableMap: v.pipe(
          v.record(v.string(), PhysicalTableSchema),
          v.description(
            'Declares the physical tables that are available in the underlying data sources.',
          ),
        ),
        LogicalTableMap: v.optional(
          v.pipe(
            v.record(v.string(), LogicalTableSchema),
            v.description(
              'Configures the combination and transformation of the data from the physical tables.',
            ),
          ),
        ),
        ImportMode: v.pipe(
          v.picklist(['SPICE', 'DIRECT_QUERY']),
          v.description('Indicates whether you want to import the data into SPICE.'),
        ),
        ColumnGroups: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnGroupSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            ),
          ),
        ),
        FieldFolders: v.optional(
          v.pipe(
            v.record(v.string(), FieldFolderSchema),
            v.description(
              'The folder that contains fields and nested subfolders for your dataset.',
            ),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions on the dataset.'),
          ),
        ),
        RowLevelPermissionDataSet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The namespace associated with the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                Arn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                PermissionPolicy: v.intersect([
                  RowLevelPermissionPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    ),
                  ),
                ]),
                FormatVersion: v.intersect([
                  RowLevelPermissionFormatVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    ),
                  ),
                ]),
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
            ),
          ),
        ),
        RowLevelPermissionTagConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
                TagRules: v.intersect([
                  RowLevelPermissionTagRuleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    ),
                  ),
                ]),
                TagRuleConfigurations: v.intersect([
                  RowLevelPermissionTagRuleConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of tags on a dataset to set row-level security. '),
          ),
        ),
        ColumnLevelPermissionRules: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnLevelPermissionRuleSchema), v.minLength(1)),
            v.description(
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
            ),
          ),
        ),
        DataSetUsageConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableUseAsDirectQuerySource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    ),
                  ),
                ]),
                DisableUseAsImportedSource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DataSourceId: v.pipe(
          v.string(),
          v.description(
            'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A display name for the data source.'),
        ),
        Type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
          ),
        ),
        DataSourceParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonElasticsearchParameters: v.intersect([
                  AmazonElasticsearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                AthenaParameters: v.intersect([
                  AthenaParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Athena.')),
                ]),
                AuroraParameters: v.intersect([
                  AuroraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora MySQL.')),
                ]),
                AuroraPostgreSqlParameters: v.intersect([
                  AuroraPostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora.')),
                ]),
                AwsIotAnalyticsParameters: v.intersect([
                  AwsIotAnalyticsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for IoT Analytics.')),
                ]),
                JiraParameters: v.intersect([
                  JiraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Jira.')),
                ]),
                MariaDbParameters: v.intersect([
                  MariaDbParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MariaDB.')),
                ]),
                MySqlParameters: v.intersect([
                  MySqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MySQL.')),
                ]),
                OracleParameters: v.intersect([
                  OracleParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Oracle.')),
                ]),
                PostgreSqlParameters: v.intersect([
                  PostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for PostgreSQL.')),
                ]),
                PrestoParameters: v.intersect([
                  PrestoParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Presto.')),
                ]),
                RdsParameters: v.intersect([
                  RdsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon RDS.')),
                ]),
                RedshiftParameters: v.intersect([
                  RedshiftParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Redshift.')),
                ]),
                S3Parameters: v.intersect([
                  S3ParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for S3.')),
                ]),
                ServiceNowParameters: v.intersect([
                  ServiceNowParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for ServiceNow.')),
                ]),
                SnowflakeParameters: v.intersect([
                  SnowflakeParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Snowflake.')),
                ]),
                SparkParameters: v.intersect([
                  SparkParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Spark.')),
                ]),
                SqlServerParameters: v.intersect([
                  SqlServerParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for SQL Server.')),
                ]),
                TeradataParameters: v.intersect([
                  TeradataParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Teradata.')),
                ]),
                TwitterParameters: v.intersect([
                  TwitterParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Twitter.')),
                ]),
                AmazonOpenSearchParameters: v.intersect([
                  AmazonOpenSearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                ExasolParameters: v.intersect([
                  ExasolParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Exasol.')),
                ]),
                DatabricksParameters: v.intersect([
                  DatabricksParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The required parameters that are needed to connect to a Databricks data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Credentials: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CredentialPair: v.intersect([
                  CredentialPairSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    ),
                  ),
                ]),
                CopySourceArn: v.intersect([
                  CopySourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  SecretArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions on the data source.'),
          ),
        ),
        VpcConnectionProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConnectionArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) for the VPC connection.'),
                  ),
                ]),
              }),
            ),
            v.description('VPC connection properties.'),
          ),
        ),
        SslProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableSsl: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('A Boolean option to control whether SSL should be disabled.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The name of the folder.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/folders/:FolderId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The name of the folder.'),
          ),
          FolderType: v.pipe(
            v.literal('SHARED'),
            v.description(
              'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
            ),
          ),
          ParentFolderArn: v.pipe(
            v.string(),
            v.description(
              '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
            ),
          ),
          Permissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            ),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description('Tags for the folder.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberType: v.picklist(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberType: v.picklist(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
          v.description('A name for the group that you want to create.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the group that you want to create.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    sValidator(
      'param',
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    sValidator(
      'param',
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    sValidator(
      'param',
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AssignmentName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
            v.minCodePoints(1),
          ),
          v.description(
            'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
          ),
        ),
        AssignmentStatus: v.pipe(
          v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
          v.description(
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
          ),
        ),
        PolicyArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            ),
          ),
        ),
        Identities: v.optional(
          v.pipe(
            v.record(v.string(), IdentityNameListSchema),
            v.description(
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description('The name that you want to use to describe the new namespace.'),
        ),
        IdentityStore: v.pipe(
          v.literal('QUICKSIGHT'),
          v.description(
            'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              "The tags that you want to associate with the namespace that you're creating.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    sValidator(
      'param',
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Schedule: v.pipe(
          v.partial(
            v.object({
              ScheduleId: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('An identifier for the refresh schedule.')),
              ]),
              ScheduleFrequency: v.intersect([
                RefreshFrequencySchema,
                v.pipe(v.any(), v.description('The frequency for the refresh schedule.')),
              ]),
              StartAfterDateTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  ),
                ),
              ]),
              RefreshType: v.intersect([
                IngestionTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              Arn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) for the refresh schedule.'),
                ),
              ]),
            }),
          ),
          v.description('The refresh schedule of a dataset.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    sValidator(
      'param',
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Schedule: v.pipe(
          v.partial(
            v.object({
              ScheduleId: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('An identifier for the refresh schedule.')),
              ]),
              ScheduleFrequency: v.intersect([
                RefreshFrequencySchema,
                v.pipe(v.any(), v.description('The frequency for the refresh schedule.')),
              ]),
              StartAfterDateTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  ),
                ),
              ]),
              RefreshType: v.intersect([
                IngestionTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              Arn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) for the refresh schedule.'),
                ),
              ]),
            }),
          ),
          v.description('The refresh schedule of a dataset.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'alias-name': v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SourceEntity: v.pipe(
            v.partial(
              v.object({
                SourceAnalysis: v.intersect([
                  TemplateSourceAnalysisSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source analysis, if it is based on an analysis.'),
                  ),
                ]),
                SourceTemplate: v.intersect([
                  TemplateSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template, if it is based on an template.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of the template.'),
          ),
          VersionDescription: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            ),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name for the template.'),
          ),
          Definition: v.pipe(
            v.partial(
              v.object({
                DataSetConfigurations: v.intersect([
                  DataSetConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a template.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the template.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The detailed definition of a template.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('A display name for the template.'),
          ),
          Permissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions to be set on the template. '),
          ),
          SourceEntity: v.pipe(
            v.partial(
              v.object({
                SourceAnalysis: v.intersect([
                  TemplateSourceAnalysisSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source analysis, if it is based on an analysis.'),
                  ),
                ]),
                SourceTemplate: v.intersect([
                  TemplateSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template, if it is based on an template.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of the template.'),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
            ),
          ),
          VersionDescription: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            ),
          ),
          Definition: v.pipe(
            v.partial(
              v.object({
                DataSetConfigurations: v.intersect([
                  DataSetConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a template.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the template.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The detailed definition of a template.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        TemplateVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the template.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        TemplateVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the template.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^(aws|[0-9]{12})$/)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'alias-name': v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name for the theme.'),
          ),
        ),
        BaseThemeId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
            ),
          ),
        ),
        Configuration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataColorPalette: v.intersect([
                  DataColorPaletteSchema,
                  v.pipe(
                    v.any(),
                    v.description('Color properties that apply to chart data colors.'),
                  ),
                ]),
                UIColorPalette: v.intersect([
                  UIColorPaletteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                    ),
                  ),
                ]),
                Sheet: v.intersect([
                  SheetStyleSchema,
                  v.pipe(v.any(), v.description('Display options related to sheets.')),
                ]),
                Typography: TypographySchema,
              }),
            ),
            v.description(
              'The theme configuration. This configuration contains all of the display properties for a theme.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('A display name for the theme.'),
        ),
        BaseThemeId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
            ),
          ),
        ),
        Configuration: v.pipe(
          v.partial(
            v.object({
              DataColorPalette: v.intersect([
                DataColorPaletteSchema,
                v.pipe(v.any(), v.description('Color properties that apply to chart data colors.')),
              ]),
              UIColorPalette: v.intersect([
                UIColorPaletteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                  ),
                ),
              ]),
              Sheet: v.intersect([
                SheetStyleSchema,
                v.pipe(v.any(), v.description('Display options related to sheets.')),
              ]),
              Typography: TypographySchema,
            }),
          ),
          v.description(
            'The theme configuration. This configuration contains all of the display properties for a theme.',
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A valid grouping of resource permissions to apply to the new theme. '),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ThemeVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the theme that the alias should reference.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ThemeVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the theme.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The display name for the dataset.'),
        ),
        PhysicalTableMap: v.pipe(
          v.record(v.string(), PhysicalTableSchema),
          v.description(
            'Declares the physical tables that are available in the underlying data sources.',
          ),
        ),
        LogicalTableMap: v.optional(
          v.pipe(
            v.record(v.string(), LogicalTableSchema),
            v.description(
              'Configures the combination and transformation of the data from the physical tables.',
            ),
          ),
        ),
        ImportMode: v.pipe(
          v.picklist(['SPICE', 'DIRECT_QUERY']),
          v.description('Indicates whether you want to import the data into SPICE.'),
        ),
        ColumnGroups: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnGroupSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            ),
          ),
        ),
        FieldFolders: v.optional(
          v.pipe(
            v.record(v.string(), FieldFolderSchema),
            v.description(
              'The folder that contains fields and nested subfolders for your dataset.',
            ),
          ),
        ),
        RowLevelPermissionDataSet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The namespace associated with the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                Arn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                PermissionPolicy: v.intersect([
                  RowLevelPermissionPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    ),
                  ),
                ]),
                FormatVersion: v.intersect([
                  RowLevelPermissionFormatVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    ),
                  ),
                ]),
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
            ),
          ),
        ),
        RowLevelPermissionTagConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
                TagRules: v.intersect([
                  RowLevelPermissionTagRuleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    ),
                  ),
                ]),
                TagRuleConfigurations: v.intersect([
                  RowLevelPermissionTagRuleConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of tags on a dataset to set row-level security. '),
          ),
        ),
        ColumnLevelPermissionRules: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnLevelPermissionRuleSchema), v.minLength(1)),
            v.description(
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            ),
          ),
        ),
        DataSetUsageConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableUseAsDirectQuerySource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    ),
                  ),
                ]),
                DisableUseAsImportedSource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DataSetRefreshProperties: v.pipe(
          v.partial(
            v.object({
              RefreshConfiguration: v.intersect([
                RefreshConfigurationSchema,
                v.pipe(v.any(), v.description('The refresh configuration for a dataset.')),
              ]),
            }),
          ),
          v.description('The refresh properties of a dataset.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A display name for the data source.'),
        ),
        DataSourceParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonElasticsearchParameters: v.intersect([
                  AmazonElasticsearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                AthenaParameters: v.intersect([
                  AthenaParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Athena.')),
                ]),
                AuroraParameters: v.intersect([
                  AuroraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora MySQL.')),
                ]),
                AuroraPostgreSqlParameters: v.intersect([
                  AuroraPostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora.')),
                ]),
                AwsIotAnalyticsParameters: v.intersect([
                  AwsIotAnalyticsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for IoT Analytics.')),
                ]),
                JiraParameters: v.intersect([
                  JiraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Jira.')),
                ]),
                MariaDbParameters: v.intersect([
                  MariaDbParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MariaDB.')),
                ]),
                MySqlParameters: v.intersect([
                  MySqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MySQL.')),
                ]),
                OracleParameters: v.intersect([
                  OracleParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Oracle.')),
                ]),
                PostgreSqlParameters: v.intersect([
                  PostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for PostgreSQL.')),
                ]),
                PrestoParameters: v.intersect([
                  PrestoParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Presto.')),
                ]),
                RdsParameters: v.intersect([
                  RdsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon RDS.')),
                ]),
                RedshiftParameters: v.intersect([
                  RedshiftParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Redshift.')),
                ]),
                S3Parameters: v.intersect([
                  S3ParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for S3.')),
                ]),
                ServiceNowParameters: v.intersect([
                  ServiceNowParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for ServiceNow.')),
                ]),
                SnowflakeParameters: v.intersect([
                  SnowflakeParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Snowflake.')),
                ]),
                SparkParameters: v.intersect([
                  SparkParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Spark.')),
                ]),
                SqlServerParameters: v.intersect([
                  SqlServerParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for SQL Server.')),
                ]),
                TeradataParameters: v.intersect([
                  TeradataParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Teradata.')),
                ]),
                TwitterParameters: v.intersect([
                  TwitterParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Twitter.')),
                ]),
                AmazonOpenSearchParameters: v.intersect([
                  AmazonOpenSearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                ExasolParameters: v.intersect([
                  ExasolParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Exasol.')),
                ]),
                DatabricksParameters: v.intersect([
                  DatabricksParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The required parameters that are needed to connect to a Databricks data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Credentials: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CredentialPair: v.intersect([
                  CredentialPairSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    ),
                  ),
                ]),
                CopySourceArn: v.intersect([
                  CopySourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  SecretArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        VpcConnectionProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConnectionArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) for the VPC connection.'),
                  ),
                ]),
              }),
            ),
            v.description('VPC connection properties.'),
          ),
        ),
        SslProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableSsl: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('A Boolean option to control whether SSL should be disabled.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    sValidator(
      'param',
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    sValidator(
      'param',
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('The description for the group that you want to update.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    sValidator(
      'param',
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespace/:Namespace/iam-policy-assignments/:AssignmentName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        ScheduleId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    sValidator(
      'param',
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ScheduleId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    sValidator(
      'param',
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    sValidator(
      'param',
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Email: v.pipe(
          v.string(),
          v.description('The email address of the user that you want to update.'),
        ),
        Role: v.pipe(
          v.picklist(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER']),
          v.description(
            '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
          ),
        ),
        CustomPermissionsName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9+=,.@_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
            ),
          ),
        ),
        UnapplyCustomPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
            ),
          ),
        ),
        ExternalLoginFederationProviderType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
            ),
          ),
        ),
        CustomFederationProviderUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            ),
          ),
        ),
        ExternalLoginId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity ID for a user in the external login provider.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    sValidator(
      'param',
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/user-principals/:PrincipalId',
    sValidator(
      'param',
      v.object({
        PrincipalId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/settings',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/settings',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DefaultNamespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description(
            'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
          ),
        ),
        NotificationEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
            ),
          ),
        ),
        TerminationProtectionEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/definition',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description(
              'A structure that describes the permissions to add and the principal to add them to.',
            ),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description(
              'A structure that describes the permissions to remove and the principal to remove them from.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/definition',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'alias-name': v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('The permissions that you want to grant on this resource.'),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('The permissions that you want to revoke from this resource.'),
          ),
          GrantLinkPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(2)),
            v.description('Grants link permissions to all users in a defined namespace.'),
          ),
          RevokeLinkPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(2)),
            v.description('Revokes link permissions from all users in a defined namespace.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The resource permissions that you want to grant to the dataset.'),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The resource permissions that you want to revoke from the dataset.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              'A list of resource permissions that you want to grant on the data source.',
            ),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              'A list of resource permissions that you want to revoke on the data source.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The permissions that you want to grant on a resource.'),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The permissions that you want to revoke from a resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/resolved-permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AssignmentStatus: v.pipe(
            v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
            v.description(
              "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
            ),
          ),
          PolicyArn: v.pipe(
            v.string(),
            v.description(
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            ),
          ),
          Identities: v.pipe(
            v.record(v.string(), IdentityNameListSchema),
            v.description(
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/ip-restriction',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/ip-restriction',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          IpRestrictionRuleMap: v.pipe(
            v.record(v.string(), IpRestrictionRuleDescriptionSchema),
            v.description(
              'A map that describes the updated IP rules with CIDR ranges and descriptions.',
            ),
          ),
          Enabled: v.pipe(
            v.boolean(),
            v.description('A value that specifies whether IP rules are turned on.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/definition',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'version-number': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'alias-name': v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be granted on the template. '),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be revoked from the template. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          GrantPermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be granted for the theme.'),
          ),
          RevokePermissions: v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be revoked from the theme.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/anonymous-user',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        SessionLifetimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(600)),
            v.description(
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            ),
          ),
        ),
        Namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description(
            'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
          ),
        ),
        SessionTags: v.optional(
          v.pipe(
            v.pipe(v.array(SessionTagSchema), v.minLength(1), v.maxLength(50)),
            v.description(
              '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
        ),
        AuthorizedResourceArns: v.pipe(
          v.array(ArnSchema),
          v.description(
            'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
          ),
        ),
        ExperienceConfiguration: v.pipe(
          v.partial(
            v.object({
              Dashboard: v.intersect([
                AnonymousUserDashboardEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
                  ),
                ),
              ]),
              DashboardVisual: v.intersect([
                AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  ),
                ),
              ]),
              QSearchBar: v.intersect([
                AnonymousUserQSearchBarEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Q search bar that you want to use for anonymous user embedding.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
          ),
        ),
        AllowedDomains: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/registered-user',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        SessionLifetimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(600)),
            v.description(
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            ),
          ),
        ),
        UserArn: v.pipe(
          v.string(),
          v.description('The Amazon Resource Name for the registered user.'),
        ),
        ExperienceConfiguration: v.pipe(
          v.partial(
            v.object({
              Dashboard: v.intersect([
                RegisteredUserDashboardEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration details for providing a dashboard embedding experience.',
                  ),
                ),
              ]),
              QuickSightConsole: v.intersect([
                RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
                  ),
                ),
              ]),
              QSearchBar: v.intersect([
                RegisteredUserQSearchBarEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              DashboardVisual: v.intersect([
                RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
          ),
        ),
        AllowedDomains: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/embed-url#creds-type',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        'creds-type': v.picklist(['IAM', 'QUICKSIGHT', 'ANONYMOUS']),
        'session-lifetime': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 15, maximum: 600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(15),
            v.maxValue(600),
          ),
        ),
        'undo-redo-disabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'reset-disabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'state-persistence-enabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'user-arn': v.optional(v.string()),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
        'additional-dashboard-ids': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ShortRestrictiveResourceIdSchema),
            v.minLength(1),
            v.maxLength(20),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/session-embed-url',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'entry-point': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          'session-lifetime': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 15, maximum: 600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(15),
            v.maxValue(600),
          ),
          'user-arn': v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/analyses',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/dashboards',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/members',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/folders',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members',
    sValidator(
      'param',
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AssignmentStatus: v.pipe(
            v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
            v.description('The status of the assignments.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/iam-policy-assignments',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions',
    sValidator(
      'param',
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-result': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/versions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/templates',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-result': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-result': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/versions',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/themes',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          type: v.picklist(['QUICKSIGHT', 'CUSTOM', 'ALL']),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/groups',
    sValidator(
      'param',
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        IdentityType: v.pipe(
          v.picklist(['IAM', 'QUICKSIGHT']),
          v.description(
            '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
          ),
        ),
        Email: v.pipe(
          v.string(),
          v.description('The email address of the user that you want to register.'),
        ),
        UserRole: v.pipe(
          v.picklist(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER']),
          v.description(
            "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
          ),
        ),
        IamArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
            ),
          ),
        ),
        SessionName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+=.@-]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
            ),
          ),
        ),
        UserName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
            v.description(
              'The Amazon QuickSight user name that you want to create for the user you are registering.',
            ),
          ),
        ),
        CustomPermissionsName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9+=,.@_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
            ),
          ),
        ),
        ExternalLoginFederationProviderType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
            ),
          ),
        ),
        CustomFederationProviderUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            ),
          ),
        ),
        ExternalLoginId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity ID for a user in the external login provider.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/restore/analyses/:AnalysisId',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/analyses',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(AnalysisSearchFilterSchema), v.length(1)),
          v.description(
            'The structure for the search filters that you want to apply to your search. ',
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A pagination token that can be used in a subsequent request.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to return.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/dashboards',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(DashboardSearchFilterSchema), v.length(1)),
          v.description(
            'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token for the next set of results, or null if there are no more results.',
            ),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to be returned per request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sets',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(DataSetSearchFilterSchema), v.length(1)),
          v.description('The filters to apply to the search.'),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A pagination token that can be used in a subsequent request.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to be returned per request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sources',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(DataSourceSearchFilterSchema), v.length(1)),
          v.description('The filters to apply to the search.'),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A pagination token that can be used in a subsequent request.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to be returned per request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/search/folders',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(FolderSearchFilterSchema), v.maxLength(100)),
          v.description(
            'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token for the next set of results, or null if there are no more results.',
            ),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to be returned per request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups-search',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Filters: v.pipe(
          v.pipe(v.array(GroupSearchFilterSchema), v.length(1)),
          v.description(
            'The structure for the search filters that you want to apply to your search.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions/:VersionNumber',
    sValidator(
      'param',
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:AwsAccountId/public-sharing-settings',
    sValidator(
      'param',
      v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          PublicSharingEnabled: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
