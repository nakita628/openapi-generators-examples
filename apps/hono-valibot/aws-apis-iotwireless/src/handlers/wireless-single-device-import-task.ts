import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, SidewalkManufacturingSnSchema } from '../components'

export const wirelessSingleDeviceImportTaskHandler = new Hono().post(
  '/wireless_single_device_import_task',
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
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
      ),
      DeviceName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the wireless device for which an import task is being started.',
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
            SidewalkManufacturingSn: v.intersect([
              SidewalkManufacturingSnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Information about an import task created for an individual Sidewalk device.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
