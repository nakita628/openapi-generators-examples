import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    sValidator(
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
    '/datastores',
    sValidator(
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
    sValidator(
      'json',
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the data store.'),
        'datastoreStorage?': type({
          'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
            type('unknown').describe(
              " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        }).describe(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the data store.'),
        'fileFormatConfiguration?': type({
          'jsonConfiguration?': type(JsonConfigurationSchema).and(
            type('unknown').describe('Contains the configuration information of the JSON format.'),
          ),
          'parquetConfiguration?': type(ParquetConfigurationSchema).and(
            type('unknown').describe(
              'Contains the configuration information of the Parquet format.',
            ),
          ),
        }).describe(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
        'datastorePartitions?': type({
          'partitions?': type(PartitionsSchema).and(
            type('unknown').describe(' A list of partition dimensions in a data store. '),
          ),
        }).describe(' Contains information about the partition dimensions in a data store. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datastores/:datastoreName',
    sValidator(
      'param',
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeStatistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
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
    '/datastores/:datastoreName',
    sValidator(
      'param',
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      type({
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'datastoreStorage?': type({
          'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
            type('unknown').describe(
              " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        }).describe(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
        'fileFormatConfiguration?': type({
          'jsonConfiguration?': type(JsonConfigurationSchema).and(
            type('unknown').describe('Contains the configuration information of the JSON format.'),
          ),
          'parquetConfiguration?': type(ParquetConfigurationSchema).and(
            type('unknown').describe(
              'Contains the configuration information of the Parquet format.',
            ),
          ),
        }).describe(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datastores/:datastoreName',
    sValidator(
      'param',
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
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
