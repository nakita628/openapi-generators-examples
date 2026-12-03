import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UnlimitedRetentionPeriodSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  ServiceManagedDatastoreS3StorageSchema,
  CustomerManagedDatastoreS3StorageSchema,
  DatastoreIotSiteWiseMultiLayerStorageSchema,
  JsonConfigurationSchema,
  ParquetConfigurationSchema,
  PartitionsSchema,
} from '../components'

export const datastoresHandler = new Hono()
  .get(
    '/datastores',
    tbValidator(
      'query',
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
    '/datastores',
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
              description: ' Contains information about the partition dimensions in a data store. ',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datastores/:datastoreName',
    tbValidator(
      'param',
      Type.Object({
        datastoreName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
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
    '/datastores/:datastoreName',
    tbValidator(
      'param',
      Type.Object({
        datastoreName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datastores/:datastoreName',
    tbValidator(
      'param',
      Type.Object({
        datastoreName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
