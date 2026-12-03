import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, SupportedRfRegionSchema, StartTimeSchema } from '../components'

export const fuotaTasksHandler = new Hono()
  .put(
    '/fuota-tasks/:Id/multicast-group',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
        MulticastGroupId: Type.String({
          maxLength: 256,
          description: 'The ID of the multicast group.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fuota-tasks/:Id/wireless-device',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
        WirelessDeviceId: Type.String({
          maxLength: 256,
          description: 'The ID of the wireless device.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fuota-tasks',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/fuota-tasks',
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
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of a FUOTA task.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
        LoRaWAN: Type.Optional(
          Type.Object(
            { RfRegion: Type.Optional(SupportedRfRegionSchema) },
            { description: 'The LoRaWAN information used with a FUOTA task.' },
          ),
        ),
        FirmwareUpdateImage: Type.String({
          minLength: 1,
          maxLength: 4096,
          description:
            'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
        }),
        FirmwareUpdateRole: Type.String({
          minLength: 1,
          maxLength: 2048,
          description: 'The firmware update role that is to be used with a FUOTA task.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
        RedundancyPercent: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          }),
        ),
        FragmentSizeBytes: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          }),
        ),
        FragmentIntervalMS: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fuota-tasks/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
    '/fuota-tasks/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
        LoRaWAN: Type.Optional(
          Type.Object(
            { StartTime: Type.Optional(StartTimeSchema) },
            { description: 'The LoRaWAN information used to start a FUOTA task.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fuota-tasks/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
  .patch(
    '/fuota-tasks/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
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
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of a FUOTA task.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        LoRaWAN: Type.Optional(
          Type.Object(
            { RfRegion: Type.Optional(SupportedRfRegionSchema) },
            { description: 'The LoRaWAN information used with a FUOTA task.' },
          ),
        ),
        FirmwareUpdateImage: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 4096,
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          }),
        ),
        FirmwareUpdateRole: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description: 'The firmware update role that is to be used with a FUOTA task.',
          }),
        ),
        RedundancyPercent: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          }),
        ),
        FragmentSizeBytes: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          }),
        ),
        FragmentIntervalMS: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fuota-tasks/:Id/multicast-groups/:MulticastGroupId',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: Type.String({
          maxLength: 256,
          description: 'The ID of the multicast group.',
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
  .delete(
    '/fuota-tasks/:Id/wireless-devices/:WirelessDeviceId',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
        WirelessDeviceId: Type.String({
          maxLength: 256,
          description: 'The ID of the wireless device.',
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
  .get(
    '/fuota-tasks/:Id/multicast-groups',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
