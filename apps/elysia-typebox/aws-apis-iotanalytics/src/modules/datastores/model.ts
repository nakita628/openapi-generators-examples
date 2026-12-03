import { t, type UnwrapSchema } from 'elysia'
import {
  CustomerManagedDatastoreS3StorageSchema,
  DatastoreIotSiteWiseMultiLayerStorageSchema,
  JsonConfigurationSchema,
  ParquetConfigurationSchema,
  PartitionsSchema,
  RetentionPeriodInDaysSchema,
  ServiceManagedDatastoreS3StorageSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
} from '../../components/schemas'

export const DatastoresModel = {
  ListDatastoresQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDatastoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatastoreHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatastoreBody: t.Object({
    datastoreName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the data store.',
    }),
    datastoreStorage: t.Optional(
      t.Object(
        {
          serviceManagedS3: t.Optional(
            t.Intersect([ServiceManagedDatastoreS3StorageSchema, t.Unknown()]),
          ),
          customerManagedS3: t.Optional(
            t.Intersect([CustomerManagedDatastoreS3StorageSchema, t.Unknown()]),
          ),
          iotSiteWiseMultiLayerStorage: t.Optional(
            t.Intersect([DatastoreIotSiteWiseMultiLayerStorageSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        },
      ),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Metadata which can be used to manage the data store.',
      }),
    ),
    fileFormatConfiguration: t.Optional(
      t.Object(
        {
          jsonConfiguration: t.Optional(t.Intersect([JsonConfigurationSchema, t.Unknown()])),
          parquetConfiguration: t.Optional(t.Intersect([ParquetConfigurationSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        },
      ),
    ),
    datastorePartitions: t.Optional(
      t.Object(
        { partitions: t.Optional(t.Intersect([PartitionsSchema, t.Unknown()])) },
        { description: ' Contains information about the partition dimensions in a data store. ' },
      ),
    ),
  }),
  DescribeDatastoreParams: t.Object({
    datastoreName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribeDatastoreQuery: t.Object({ includeStatistics: t.Optional(t.Boolean()) }),
  DescribeDatastoreHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatastoreParams: t.Object({
    datastoreName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdateDatastoreHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatastoreBody: t.Object({
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
    datastoreStorage: t.Optional(
      t.Object(
        {
          serviceManagedS3: t.Optional(
            t.Intersect([ServiceManagedDatastoreS3StorageSchema, t.Unknown()]),
          ),
          customerManagedS3: t.Optional(
            t.Intersect([CustomerManagedDatastoreS3StorageSchema, t.Unknown()]),
          ),
          iotSiteWiseMultiLayerStorage: t.Optional(
            t.Intersect([DatastoreIotSiteWiseMultiLayerStorageSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        },
      ),
    ),
    fileFormatConfiguration: t.Optional(
      t.Object(
        {
          jsonConfiguration: t.Optional(t.Intersect([JsonConfigurationSchema, t.Unknown()])),
          parquetConfiguration: t.Optional(t.Intersect([ParquetConfigurationSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        },
      ),
    ),
  }),
  DeleteDatastoreParams: t.Object({
    datastoreName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteDatastoreHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DatastoresModel = {
  [k in keyof typeof DatastoresModel]: UnwrapSchema<(typeof DatastoresModel)[k]>
}
