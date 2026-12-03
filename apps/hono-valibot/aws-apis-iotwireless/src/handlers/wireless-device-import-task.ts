import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, DeviceCreationFileSchema, RoleSchema } from '../components'

export const wirelessDeviceImportTaskHandler = new Hono()
  .get(
    '/wireless_device_import_task/:Id',
    sValidator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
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
  .delete(
    '/wireless_device_import_task/:Id',
    sValidator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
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
  .patch(
    '/wireless_device_import_task/:Id',
    sValidator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Sidewalk object information for updating an import task.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless_device_import_task',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                  ),
                ),
              ]),
              Role: v.intersect([
                RoleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about an import task created for bulk provisioning.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
