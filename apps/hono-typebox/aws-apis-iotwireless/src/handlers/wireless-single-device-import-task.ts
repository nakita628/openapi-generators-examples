import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, SidewalkManufacturingSnSchema } from '../components'

export const wirelessSingleDeviceImportTaskHandler = new Hono().post(
  '/wireless_single_device_import_task',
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
      DestinationName: Type.String({
        pattern: '[a-zA-Z0-9-_]+',
        maxLength: 128,
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
      }),
      ClientRequestToken: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9-_]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        }),
      ),
      DeviceName: Type.Optional(
        Type.String({
          description: 'The name of the wireless device for which an import task is being started.',
        }),
      ),
      Tags: Type.Optional(
        Type.Array(TagSchema, {
          minItems: 0,
          maxItems: 200,
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
      ),
      Sidewalk: Type.Object(
        {
          SidewalkManufacturingSn: Type.Optional(
            Type.Intersect([
              SidewalkManufacturingSnSchema,
              Type.Any({
                description:
                  'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
              }),
            ]),
          ),
        },
        {
          description:
            'Information about an import task created for an individual Sidewalk device.',
        },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
