import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespace: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      z.object({
        Name: z.string().min(1).max(200).meta({ description: 'The name of the folder.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:AwsAccountId/folders/:FolderId',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSetId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
        DataSourceId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        DataSetId: z.string(),
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        AwsAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12),
      }),
    ),
    sValidator(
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
    sValidator(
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
