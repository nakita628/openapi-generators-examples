import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const datastoresHandler = new Hono()
  .get(
    '/datastores',
    describeRoute({
      operationId: 'ListDatastores',
      description: 'Retrieves a list of data stores.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDatastoresResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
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
    '/datastores',
    describeRoute({
      operationId: 'CreateDatastore',
      description: 'Creates a data store, which is a repository for messages.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDatastoreResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
        datastoreName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name of the data store.'),
        ),
        datastoreStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                iotSiteWiseMultiLayerStorage: v.intersect([
                  DatastoreIotSiteWiseMultiLayerStorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        ),
        retentionPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Metadata which can be used to manage the data store.'),
          ),
        ),
        fileFormatConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                jsonConfiguration: v.intersect([
                  JsonConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the JSON format.'),
                  ),
                ]),
                parquetConfiguration: v.intersect([
                  ParquetConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the Parquet format.'),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
            ),
          ),
        ),
        datastorePartitions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                partitions: v.intersect([
                  PartitionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(' A list of partition dimensions in a data store. '),
                  ),
                ]),
              }),
            ),
            v.description(' Contains information about the partition dimensions in a data store. '),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeDatastoreResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeStatistics: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .put(
    '/datastores/:datastoreName',
    describeRoute({
      operationId: 'UpdateDatastore',
      description: 'Used to update the settings of a data store.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
      v.partial(
        v.object({
          retentionPeriod: v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
          datastoreStorage: v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                iotSiteWiseMultiLayerStorage: v.intersect([
                  DatastoreIotSiteWiseMultiLayerStorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          fileFormatConfiguration: v.pipe(
            v.partial(
              v.object({
                jsonConfiguration: v.intersect([
                  JsonConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the JSON format.'),
                  ),
                ]),
                parquetConfiguration: v.intersect([
                  ParquetConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the Parquet format.'),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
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
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
