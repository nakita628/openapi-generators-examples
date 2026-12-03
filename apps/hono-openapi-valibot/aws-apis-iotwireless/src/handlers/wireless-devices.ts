import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  AssociateWirelessDeviceWithThingResponseSchema,
  CreateWirelessDeviceResponseSchema,
  DevEuiSchema,
  DeviceProfileIdSchema,
  ServiceProfileIdSchema,
  OtaaV11Schema,
  OtaaV10XSchema,
  AbpV11Schema,
  AbpV10XSchema,
  FPortsSchema,
  DeleteQueuedMessagesResponseSchema,
  DeleteWirelessDeviceResponseSchema,
  DeregisterWirelessDeviceResponseSchema,
  DisassociateWirelessDeviceFromThingResponseSchema,
  GetWirelessDeviceResponseSchema,
  GetWirelessDeviceStatisticsResponseSchema,
  ListQueuedMessagesResponseSchema,
  ListWirelessDevicesResponseSchema,
  SendDataToWirelessDeviceResponseSchema,
  LoRaWANSendDataToDeviceSchema,
  SidewalkSendDataToDeviceSchema,
  TestWirelessDeviceResponseSchema,
  UpdateWirelessDeviceResponseSchema,
  UpdateAbpV11Schema,
  UpdateAbpV10XSchema,
  UpdateFPortsSchema,
} from '../components'

export const wirelessDevicesHandler = new Hono()
  .put(
    '/wireless-devices/:Id/thing',
    describeRoute({
      operationId: 'AssociateWirelessDeviceWithThing',
      description: 'Associates a wireless device with a thing.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(AssociateWirelessDeviceWithThingResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        ThingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to associate with the wireless device.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/thing',
    describeRoute({
      operationId: 'DisassociateWirelessDeviceFromThing',
      description: 'Disassociates a wireless device from its currently associated thing.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateWirelessDeviceFromThingResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
  .get(
    '/wireless-devices',
    describeRoute({
      operationId: 'ListWirelessDevices',
      description: 'Lists the wireless devices registered to your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListWirelessDevicesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          destinationName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          deviceProfileId: v.pipe(v.string(), v.maxCodePoints(256)),
          serviceProfileId: v.pipe(v.string(), v.maxCodePoints(256)),
          wirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']),
          fuotaTaskId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of a FUOTA task.'),
          ),
          multicastGroupId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of the multicast group.'),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
  .post(
    '/wireless-devices',
    describeRoute({
      operationId: 'CreateWirelessDevice',
      description: 'Provisions a wireless device.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateWirelessDeviceResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      v.object({
        Type: v.pipe(
          v.picklist(['Sidewalk', 'LoRaWAN']),
          v.description('The wireless device type.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description('The name of the destination to assign to the new wireless device.'),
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
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DevEui: v.intersect([
                  DevEuiSchema,
                  v.pipe(v.any(), v.description('The DevEUI value.')),
                ]),
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the new wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                OtaaV1_1: v.intersect([
                  OtaaV11Schema,
                  v.pipe(v.any(), v.description('OTAA device object for v1.1 for create APIs')),
                ]),
                OtaaV1_0_x: v.intersect([
                  OtaaV10XSchema,
                  v.pipe(v.any(), v.description('OTAA device object for create APIs for v1.0.x')),
                ]),
                AbpV1_1: v.intersect([
                  AbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for create APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  AbpV10XSchema,
                  v.pipe(v.any(), v.description('LoRaWAN object for create APIs')),
                ]),
                FPorts: FPortsSchema,
              }),
            ),
            v.description('LoRaWAN object for create functions.'),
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
        Positioning: v.optional(
          v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        ),
        Sidewalk: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
                ]),
              }),
            ),
            v.description('Sidewalk object for creating a wireless device.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    describeRoute({
      operationId: 'DeleteQueuedMessages',
      description: 'Remove queued messages from the downlink queue.',
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteQueuedMessagesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        messageId: v.string(),
        WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
      }),
    ),
    validator(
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
    '/wireless-devices/:Id',
    describeRoute({
      operationId: 'DeleteWirelessDevice',
      description: 'Deletes a wireless device.',
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteWirelessDeviceResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
    '/wireless-devices/:Id',
    describeRoute({
      operationId: 'UpdateWirelessDevice',
      description: 'Updates properties of a wireless device.',
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateWirelessDeviceResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          DestinationName: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description('The name of the new destination for the device.'),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The new name of the resource.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                AbpV1_1: v.intersect([
                  UpdateAbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  UpdateAbpV10XSchema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.0.x')),
                ]),
                FPorts: v.intersect([
                  UpdateFPortsSchema,
                  v.pipe(
                    v.any(),
                    v.description('FPorts object for the positioning information of the device.'),
                  ),
                ]),
              }),
            ),
            v.description('LoRaWAN object for update functions.'),
          ),
          Positioning: v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    describeRoute({
      operationId: 'DeregisterWirelessDevice',
      description: 'Deregister a wireless device from AWS IoT Wireless.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeregisterWirelessDeviceResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'query',
      v.partial(v.object({ WirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']) })),
    ),
    validator(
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
  .get(
    '/wireless-devices/:Identifier#identifierType',
    describeRoute({
      operationId: 'GetWirelessDevice',
      description: 'Gets information about a wireless device.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetWirelessDeviceResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'query',
      v.object({
        identifierType: v.picklist([
          'WirelessDeviceId',
          'DevEui',
          'ThingName',
          'SidewalkManufacturingSn',
        ]),
      }),
    ),
    validator(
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
  .get(
    '/wireless-devices/:Id/statistics',
    describeRoute({
      operationId: 'GetWirelessDeviceStatistics',
      description: 'Gets operating information about a wireless device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetWirelessDeviceStatisticsResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
  .get(
    '/wireless-devices/:Id/data',
    describeRoute({
      operationId: 'ListQueuedMessages',
      description: 'List queued messages in the downlink queue.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListQueuedMessagesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          WirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
  .post(
    '/wireless-devices/:Id/data',
    describeRoute({
      operationId: 'SendDataToWirelessDevice',
      description: 'Sends a decrypted application data frame to a device.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SendDataToWirelessDeviceResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        TransmitMode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description(
            'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          ),
        ),
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('LoRaWAN device info.')),
                ]),
                Sidewalk: v.intersect([
                  SidewalkSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
                ]),
              }),
            ),
            v.description('WirelessMetadata object.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/test',
    describeRoute({
      operationId: 'TestWirelessDevice',
      description:
        'Simulates a provisioned device by sending an uplink data payload of <code>Hello</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TestWirelessDeviceResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    validator(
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
