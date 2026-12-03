import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this dataset.'),
          ),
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
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    validator(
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
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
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
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    validator(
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
