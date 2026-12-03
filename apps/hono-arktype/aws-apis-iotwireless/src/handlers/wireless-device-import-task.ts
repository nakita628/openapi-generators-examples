import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagSchema, DeviceCreationFileSchema, RoleSchema } from '../components'

export const wirelessDeviceImportTaskHandler = new Hono()
  .get(
    '/wireless_device_import_task/:Id',
    sValidator(
      'param',
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
  .delete(
    '/wireless_device_import_task/:Id',
    sValidator(
      'param',
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
  .patch(
    '/wireless_device_import_task/:Id',
    sValidator(
      'param',
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
    sValidator(
      'json',
      type({
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
            ),
          ),
        }).describe('Sidewalk object information for updating an import task.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless_device_import_task',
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
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
            ),
          ),
          'Role?': type(RoleSchema).and(
            type('unknown').describe(
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
            ),
          ),
        }).describe('Information about an import task created for bulk provisioning.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
