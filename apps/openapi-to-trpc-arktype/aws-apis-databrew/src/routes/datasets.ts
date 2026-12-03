import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDatasetResponseSchema,
  CsvOptionsSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  ExcelOptionsSchema,
  FilesLimitSchema,
  FilterExpressionSchema,
  JsonOptionsSchema,
  ListDatasetsResponseSchema,
  MetadataSchema,
  PathParametersMapSchema,
  S3LocationSchema,
  TagValueSchema,
  UpdateDatasetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this dataset.',
        ),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
      }),
    )
    .output(UpdateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
