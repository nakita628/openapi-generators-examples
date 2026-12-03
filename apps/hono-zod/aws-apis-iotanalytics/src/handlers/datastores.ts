import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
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
    '/datastores',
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
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the data store.' }),
        datastoreStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            iotSiteWiseMultiLayerStorage: z
              .intersection(
                DatastoreIotSiteWiseMultiLayerStorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the data store.' })
          .exactOptional(),
        fileFormatConfiguration: z
          .object({
            jsonConfiguration: z
              .intersection(
                JsonConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the JSON format.',
                  }),
              )
              .exactOptional(),
            parquetConfiguration: z
              .intersection(
                ParquetConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the Parquet format.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          })
          .exactOptional(),
        datastorePartitions: z
          .object({
            partitions: z
              .intersection(
                PartitionsSchema,
                z.any().meta({ description: ' A list of partition dimensions in a data store. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description: ' Contains information about the partition dimensions in a data store. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datastores/:datastoreName',
    sValidator(
      'param',
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator('query', z.object({ includeStatistics: z.stringbool().exactOptional() })),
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
    '/datastores/:datastoreName',
    sValidator(
      'param',
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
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
    sValidator(
      'json',
      z.object({
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        datastoreStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            iotSiteWiseMultiLayerStorage: z
              .intersection(
                DatastoreIotSiteWiseMultiLayerStorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          })
          .exactOptional(),
        fileFormatConfiguration: z
          .object({
            jsonConfiguration: z
              .intersection(
                JsonConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the JSON format.',
                  }),
              )
              .exactOptional(),
            parquetConfiguration: z
              .intersection(
                ParquetConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the Parquet format.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datastores/:datastoreName',
    sValidator(
      'param',
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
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
