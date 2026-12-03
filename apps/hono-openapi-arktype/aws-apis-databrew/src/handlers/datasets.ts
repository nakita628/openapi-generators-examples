import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  CreateDatasetResponseSchema,
  JsonOptionsSchema,
  ExcelOptionsSchema,
  CsvOptionsSchema,
  S3LocationSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  MetadataSchema,
  FilterExpressionSchema,
  FilesLimitSchema,
  PathParametersMapSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  ListDatasetsResponseSchema,
  UpdateDatasetResponseSchema,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    describeRoute({
      operationId: 'ListDatasets',
      description: 'Lists all of the DataBrew datasets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDatasetsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    describeRoute({
      operationId: 'CreateDataset',
      description: 'Creates a new DataBrew dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDatasetResponseSchema) } },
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
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:name',
    describeRoute({
      operationId: 'DescribeDataset',
      description: 'Returns the definition of a specific DataBrew dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeDatasetResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasets/:name',
    describeRoute({
      operationId: 'UpdateDataset',
      description: 'Modifies the definition of an existing DataBrew dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDatasetResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:name',
    describeRoute({
      operationId: 'DeleteDataset',
      description: 'Deletes a dataset from DataBrew.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDatasetResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
