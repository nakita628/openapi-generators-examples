import { t, type UnwrapSchema } from 'elysia'
import {
  CustomerManagedS3StorageSchema,
  NumberOfDaysSchema,
  UnlimitedSchema,
} from '../../components/schemas'

export const ConfigurationModel = {
  DescribeDefaultEncryptionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDefaultEncryptionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDefaultEncryptionConfigurationBody: t.Object({
    encryptionType: t.UnionEnum(['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION'], {
      description: 'The type of encryption used for the encryption configuration.',
      default: undefined,
    }),
    kmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description:
          'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
      }),
    ),
  }),
  DescribeStorageConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutStorageConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutStorageConfigurationBody: t.Object({
    storageType: t.UnionEnum(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE'], {
      description:
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      default: undefined,
    }),
    multiLayerStorage: t.Optional(
      t.Object(
        {
          customerManagedS3Storage: t.Optional(
            t.Intersect([CustomerManagedS3StorageSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains information about the storage destination.' },
      ),
    ),
    disassociatedDataStorage: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        default: undefined,
      }),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          numberOfDays: t.Optional(t.Intersect([NumberOfDaysSchema, t.Unknown()])),
          unlimited: t.Optional(t.Intersect([UnlimitedSchema, t.Unknown()])),
        },
        {
          description:
            'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
        },
      ),
    ),
  }),
} as const

export type ConfigurationModel = {
  [k in keyof typeof ConfigurationModel]: UnwrapSchema<(typeof ConfigurationModel)[k]>
}
