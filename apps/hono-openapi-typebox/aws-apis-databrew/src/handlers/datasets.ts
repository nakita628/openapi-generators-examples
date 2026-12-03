import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    describeRoute({
      operationId: 'ListDatasets',
      description: 'Lists all of the DataBrew datasets.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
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
          nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 2000 })),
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
    '/datasets',
    describeRoute({
      operationId: 'CreateDataset',
      description: 'Creates a new DataBrew dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDatasetResponseSchema)),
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
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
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
            maxLength: 255,
            description:
              'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
          Format: Type.Optional(
            Type.Union(
              [
                Type.Literal('CSV'),
                Type.Literal('JSON'),
                Type.Literal('PARQUET'),
                Type.Literal('EXCEL'),
                Type.Literal('ORC'),
              ],
              {
                description:
                  'The file format of a dataset that is created from an Amazon S3 file or folder.',
              },
            ),
          ),
          FormatOptions: Type.Optional(
            Type.Object(
              {
                Json: Type.Optional(
                  Type.Intersect([
                    JsonOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how JSON input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
                Excel: Type.Optional(
                  Type.Intersect([
                    ExcelOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how Excel input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
                Csv: Type.Optional(
                  Type.Intersect([
                    CsvOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how CSV input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
              },
            ),
          ),
          Input: Type.Object(
            {
              S3InputDefinition: Type.Optional(
                Type.Intersect([
                  S3LocationSchema,
                  Type.Any({ description: 'The Amazon S3 location where the data is stored.' }),
                ]),
              ),
              DataCatalogInputDefinition: Type.Optional(
                Type.Intersect([
                  DataCatalogInputDefinitionSchema,
                  Type.Any({ description: 'The Glue Data Catalog parameters for the data.' }),
                ]),
              ),
              DatabaseInputDefinition: Type.Optional(
                Type.Intersect([
                  DatabaseInputDefinitionSchema,
                  Type.Any({
                    description:
                      'Connection information for dataset input files stored in a database.',
                  }),
                ]),
              ),
              Metadata: Type.Optional(
                Type.Intersect([
                  MetadataSchema,
                  Type.Any({
                    description:
                      'Contains additional resource information needed for specific datasets.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
            },
          ),
          PathOptions: Type.Optional(
            Type.Object(
              {
                LastModifiedDateCondition: Type.Optional(
                  Type.Intersect([
                    FilterExpressionSchema,
                    Type.Any({
                      description:
                        'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    }),
                  ]),
                ),
                FilesLimit: Type.Optional(
                  Type.Intersect([
                    FilesLimitSchema,
                    Type.Any({
                      description:
                        'If provided, this structure imposes a limit on a number of files that should be selected.',
                    }),
                  ]),
                ),
                Parameters: Type.Optional(
                  Type.Intersect([
                    PathParametersMapSchema,
                    Type.Any({
                      description:
                        'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
              },
            ),
          ),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 200,
              description: 'Metadata tags to apply to this dataset.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDatasetResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
    '/datasets/:name',
    describeRoute({
      operationId: 'UpdateDataset',
      description: 'Modifies the definition of an existing DataBrew dataset.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDatasetResponseSchema)),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
          Format: Type.Optional(
            Type.Union(
              [
                Type.Literal('CSV'),
                Type.Literal('JSON'),
                Type.Literal('PARQUET'),
                Type.Literal('EXCEL'),
                Type.Literal('ORC'),
              ],
              {
                description:
                  'The file format of a dataset that is created from an Amazon S3 file or folder.',
              },
            ),
          ),
          FormatOptions: Type.Optional(
            Type.Object(
              {
                Json: Type.Optional(
                  Type.Intersect([
                    JsonOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how JSON input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
                Excel: Type.Optional(
                  Type.Intersect([
                    ExcelOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how Excel input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
                Csv: Type.Optional(
                  Type.Intersect([
                    CsvOptionsSchema,
                    Type.Any({
                      description:
                        'Options that define how CSV input is to be interpreted by DataBrew.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
              },
            ),
          ),
          Input: Type.Object(
            {
              S3InputDefinition: Type.Optional(
                Type.Intersect([
                  S3LocationSchema,
                  Type.Any({ description: 'The Amazon S3 location where the data is stored.' }),
                ]),
              ),
              DataCatalogInputDefinition: Type.Optional(
                Type.Intersect([
                  DataCatalogInputDefinitionSchema,
                  Type.Any({ description: 'The Glue Data Catalog parameters for the data.' }),
                ]),
              ),
              DatabaseInputDefinition: Type.Optional(
                Type.Intersect([
                  DatabaseInputDefinitionSchema,
                  Type.Any({
                    description:
                      'Connection information for dataset input files stored in a database.',
                  }),
                ]),
              ),
              Metadata: Type.Optional(
                Type.Intersect([
                  MetadataSchema,
                  Type.Any({
                    description:
                      'Contains additional resource information needed for specific datasets.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
            },
          ),
          PathOptions: Type.Optional(
            Type.Object(
              {
                LastModifiedDateCondition: Type.Optional(
                  Type.Intersect([
                    FilterExpressionSchema,
                    Type.Any({
                      description:
                        'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    }),
                  ]),
                ),
                FilesLimit: Type.Optional(
                  Type.Intersect([
                    FilesLimitSchema,
                    Type.Any({
                      description:
                        'If provided, this structure imposes a limit on a number of files that should be selected.',
                    }),
                  ]),
                ),
                Parameters: Type.Optional(
                  Type.Intersect([
                    PathParametersMapSchema,
                    Type.Any({
                      description:
                        'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDatasetResponseSchema)),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
