import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnlimitedRetentionPeriodSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateDatastoreResponseSchema,
  ServiceManagedDatastoreS3StorageSchema,
  CustomerManagedDatastoreS3StorageSchema,
  DatastoreIotSiteWiseMultiLayerStorageSchema,
  JsonConfigurationSchema,
  ParquetConfigurationSchema,
  PartitionsSchema,
  DescribeDatastoreResponseSchema,
  ListDatastoresResponseSchema,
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

export const datastoresHandler = new Hono()
  .get(
    '/datastores',
    describeRoute({
      operationId: 'ListDatastores',
      description: 'Retrieves a list of data stores.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatastoresResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(Type.String()),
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
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
    '/datastores',
    describeRoute({
      operationId: 'CreateDatastore',
      description: 'Creates a data store, which is a repository for messages.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDatastoreResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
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
          datastoreName: Type.String({
            pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the data store.',
          }),
          datastoreStorage: Type.Optional(
            Type.Object(
              {
                serviceManagedS3: Type.Optional(
                  Type.Intersect([
                    ServiceManagedDatastoreS3StorageSchema,
                    Type.Any({
                      description:
                        "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
                customerManagedS3: Type.Optional(
                  Type.Intersect([
                    CustomerManagedDatastoreS3StorageSchema,
                    Type.Any({
                      description:
                        "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
                iotSiteWiseMultiLayerStorage: Type.Optional(
                  Type.Intersect([
                    DatastoreIotSiteWiseMultiLayerStorageSchema,
                    Type.Any({
                      description:
                        " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
              },
              {
                description:
                  "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
              },
            ),
          ),
          retentionPeriod: Type.Optional(
            Type.Object(
              {
                unlimited: Type.Optional(
                  Type.Intersect([
                    UnlimitedRetentionPeriodSchema,
                    Type.Any({ description: 'If true, message data is kept indefinitely.' }),
                  ]),
                ),
                numberOfDays: Type.Optional(
                  Type.Intersect([
                    RetentionPeriodInDaysSchema,
                    Type.Any({
                      description:
                        'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    }),
                  ]),
                ),
              },
              { description: 'How long, in days, message data is kept.' },
            ),
          ),
          tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 50,
              description: 'Metadata which can be used to manage the data store.',
            }),
          ),
          fileFormatConfiguration: Type.Optional(
            Type.Object(
              {
                jsonConfiguration: Type.Optional(
                  Type.Intersect([
                    JsonConfigurationSchema,
                    Type.Any({
                      description: 'Contains the configuration information of the JSON format.',
                    }),
                  ]),
                ),
                parquetConfiguration: Type.Optional(
                  Type.Intersect([
                    ParquetConfigurationSchema,
                    Type.Any({
                      description: 'Contains the configuration information of the Parquet format.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
              },
            ),
          ),
          datastorePartitions: Type.Optional(
            Type.Object(
              {
                partitions: Type.Optional(
                  Type.Intersect([
                    PartitionsSchema,
                    Type.Any({ description: ' A list of partition dimensions in a data store. ' }),
                  ]),
                ),
              },
              {
                description:
                  ' Contains information about the partition dimensions in a data store. ',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datastores/:datastoreName',
    describeRoute({
      operationId: 'DescribeDatastore',
      description: 'Retrieves information about a data store.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDatastoreResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datastoreName: Type.String({
            pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
            minLength: 1,
            maxLength: 128,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeStatistics: Type.Optional(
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
    '/datastores/:datastoreName',
    describeRoute({
      operationId: 'UpdateDatastore',
      description: 'Used to update the settings of a data store.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datastoreName: Type.String({
            pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
            minLength: 1,
            maxLength: 128,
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
          retentionPeriod: Type.Optional(
            Type.Object(
              {
                unlimited: Type.Optional(
                  Type.Intersect([
                    UnlimitedRetentionPeriodSchema,
                    Type.Any({ description: 'If true, message data is kept indefinitely.' }),
                  ]),
                ),
                numberOfDays: Type.Optional(
                  Type.Intersect([
                    RetentionPeriodInDaysSchema,
                    Type.Any({
                      description:
                        'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    }),
                  ]),
                ),
              },
              { description: 'How long, in days, message data is kept.' },
            ),
          ),
          datastoreStorage: Type.Optional(
            Type.Object(
              {
                serviceManagedS3: Type.Optional(
                  Type.Intersect([
                    ServiceManagedDatastoreS3StorageSchema,
                    Type.Any({
                      description:
                        "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
                customerManagedS3: Type.Optional(
                  Type.Intersect([
                    CustomerManagedDatastoreS3StorageSchema,
                    Type.Any({
                      description:
                        "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
                iotSiteWiseMultiLayerStorage: Type.Optional(
                  Type.Intersect([
                    DatastoreIotSiteWiseMultiLayerStorageSchema,
                    Type.Any({
                      description:
                        " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    }),
                  ]),
                ),
              },
              {
                description:
                  "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
              },
            ),
          ),
          fileFormatConfiguration: Type.Optional(
            Type.Object(
              {
                jsonConfiguration: Type.Optional(
                  Type.Intersect([
                    JsonConfigurationSchema,
                    Type.Any({
                      description: 'Contains the configuration information of the JSON format.',
                    }),
                  ]),
                ),
                parquetConfiguration: Type.Optional(
                  Type.Intersect([
                    ParquetConfigurationSchema,
                    Type.Any({
                      description: 'Contains the configuration information of the Parquet format.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datastores/:datastoreName',
    describeRoute({
      operationId: 'DeleteDatastore',
      description: 'Deletes the specified data store.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datastoreName: Type.String({
            pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
            minLength: 1,
            maxLength: 128,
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
