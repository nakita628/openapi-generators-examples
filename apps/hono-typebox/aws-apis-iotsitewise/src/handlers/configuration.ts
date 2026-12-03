import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CustomerManagedS3StorageSchema, NumberOfDaysSchema, UnlimitedSchema } from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration/account/encryption',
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
    '/configuration/account/encryption',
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
        encryptionType: Type.Union(
          [Type.Literal('SITEWISE_DEFAULT_ENCRYPTION'), Type.Literal('KMS_BASED_ENCRYPTION')],
          { description: 'The type of encryption used for the encryption configuration.' },
        ),
        kmsKeyId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configuration/account/storage',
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
    '/configuration/account/storage',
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
        storageType: Type.Union(
          [Type.Literal('SITEWISE_DEFAULT_STORAGE'), Type.Literal('MULTI_LAYER_STORAGE')],
          {
            description:
              '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
          },
        ),
        multiLayerStorage: Type.Optional(
          Type.Object(
            {
              customerManagedS3Storage: Type.Optional(
                Type.Intersect([
                  CustomerManagedS3StorageSchema,
                  Type.Any({
                    description: 'Contains information about a customer managed Amazon S3 bucket.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the storage destination.' },
          ),
        ),
        disassociatedDataStorage: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description:
              "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
          }),
        ),
        retentionPeriod: Type.Optional(
          Type.Object(
            {
              numberOfDays: Type.Optional(
                Type.Intersect([
                  NumberOfDaysSchema,
                  Type.Any({
                    description:
                      '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
                  }),
                ]),
              ),
              unlimited: Type.Optional(
                Type.Intersect([
                  UnlimitedSchema,
                  Type.Any({
                    description:
                      '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
                  }),
                ]),
              ),
            },
            {
              description:
                'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
