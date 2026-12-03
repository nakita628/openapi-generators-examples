import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  DescribeDeviceResponseSchema,
  ResourceNotFoundExceptionSchema,
  FinalizeDeviceClaimResponseSchema,
  StringSchema,
  PreconditionFailedExceptionSchema,
  ResourceConflictExceptionSchema,
  GetDeviceMethodsResponseSchema,
  InitiateDeviceClaimResponseSchema,
  InvokeDeviceMethodResponseSchema,
  RangeNotSatisfiableExceptionSchema,
  ListDeviceEventsResponseSchema,
  ListDevicesResponseSchema,
  UnclaimDeviceResponseSchema,
  UpdateDeviceStateResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const devicesHandler = new Hono()
  .get(
    '/devices/:deviceId',
    describeRoute({
      operationId: 'DescribeDevice',
      description:
        'Given a device ID, returns a DescribeDeviceResponse object describing the\n details of the device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:deviceId/finalize-claim',
    describeRoute({
      operationId: 'FinalizeDeviceClaim',
      description:
        '<p>Given a device ID, finalizes the claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FinalizeDeviceClaimResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PreconditionFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceConflictExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:deviceId/methods',
    describeRoute({
      operationId: 'GetDeviceMethods',
      description: 'Given a device ID, returns the invokable methods associated with the device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeviceMethodsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:deviceId/methods',
    describeRoute({
      operationId: 'InvokeDeviceMethod',
      description:
        'Given a device ID, issues a request to invoke a named device method (with possible\n parameters). See the "Example POST" code snippet below.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvokeDeviceMethodResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PreconditionFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'RangeNotSatisfiableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RangeNotSatisfiableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceConflictExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deviceMethod: Type.Optional(
            Type.Object(
              {
                DeviceType: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The type of the device, such as "button".' }),
                  ]),
                ),
                MethodName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description: 'The name of the method applicable to the deviceType.',
                    }),
                  ]),
                ),
              },
              { description: 'The device method to invoke.' },
            ),
          ),
          deviceMethodParameters: Type.Optional(
            Type.String({
              description: 'A JSON encoded string containing the device method request parameters.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:deviceId/initiate-claim',
    describeRoute({
      operationId: 'InitiateDeviceClaim',
      description:
        '<p>Given a device ID, initiates a claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InitiateDeviceClaimResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceConflictExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:deviceId/events#fromTimeStamp&toTimeStamp',
    describeRoute({
      operationId: 'ListDeviceEvents',
      description:
        'Using a device ID, returns a DeviceEventsResponse object containing an\n array of events for the device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDeviceEventsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'RangeNotSatisfiableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RangeNotSatisfiableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromTimeStamp: Type.String({ format: 'date-time' }),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          toTimeStamp: Type.String({ format: 'date-time' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices',
    describeRoute({
      operationId: 'ListDevices',
      description: 'Lists the 1-Click compatible devices associated with your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListDevicesResponseSchema)) },
          },
        },
        '480': {
          description: 'RangeNotSatisfiableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RangeNotSatisfiableExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deviceType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:deviceId/unclaim',
    describeRoute({
      operationId: 'UnclaimDevice',
      description: 'Disassociates a device from your AWS account using its device ID.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnclaimDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:deviceId/state',
    describeRoute({
      operationId: 'UpdateDeviceState',
      description:
        'Using a Boolean value (true or false), this operation\n enables or disables the device given a device ID.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDeviceStateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Optional(
            Type.Boolean({
              description: 'If true, the device is enabled. If false, the device is\n disabled.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
