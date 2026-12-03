import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptInputDeviceTransferResponseSchema,
  BadRequestExceptionSchema,
  UnprocessableEntityExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  BadGatewayExceptionSchema,
  NotFoundExceptionSchema,
  GatewayTimeoutExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConflictExceptionSchema,
  BatchDeleteResponseSchema,
  StringSchema,
  BatchStartResponseSchema,
  BatchStopResponseSchema,
  BatchUpdateScheduleResponseSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  CancelInputDeviceTransferResponseSchema,
  ClaimDeviceResponseSchema,
  CreateChannelResponseSchema,
  CdiInputResolutionSchema,
  OutputDestinationSchema,
  ListOfAudioDescriptionSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BlackoutSlateSchema,
  ListOfCaptionDescriptionSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  MotionGraphicsConfigurationSchema,
  NielsenConfigurationSchema,
  ListOfOutputGroupSchema,
  TimecodeConfigSchema,
  ListOfVideoDescriptionSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  MaintenanceDaySchema,
  StringPattern010920300Schema,
  CreateInputResponseSchema,
  InputDestinationRequestSchema,
  InputDeviceSettingsSchema,
  MediaConnectFlowRequestSchema,
  InputSourceRequestSchema,
  CreateInputSecurityGroupResponseSchema,
  InputWhitelistRuleCidrSchema,
  CreateMultiplexResponseSchema,
  IntegerMin800Max3000Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin0Max100000000Schema,
  CreateMultiplexProgramResponseSchema,
  PreferredChannelPipelineSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  CreatePartnerInputResponseSchema,
  DeleteChannelResponseSchema,
  DeleteInputResponseSchema,
  DeleteInputSecurityGroupResponseSchema,
  DeleteMultiplexResponseSchema,
  DeleteMultiplexProgramResponseSchema,
  DeleteReservationResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeChannelResponseSchema,
  DescribeInputResponseSchema,
  DescribeInputDeviceResponseSchema,
  DescribeInputDeviceThumbnailResponseSchema,
  DescribeInputSecurityGroupResponseSchema,
  DescribeMultiplexResponseSchema,
  DescribeMultiplexProgramResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  DescribeScheduleResponseSchema,
  ListChannelsResponseSchema,
  ListInputDeviceTransfersResponseSchema,
  ListInputDevicesResponseSchema,
  ListInputSecurityGroupsResponseSchema,
  ListInputsResponseSchema,
  ListMultiplexProgramsResponseSchema,
  ListMultiplexesResponseSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  PurchaseOfferingResponseSchema,
  ReservationAutomaticRenewalSchema,
  IntegerMin1Schema,
  RebootInputDeviceResponseSchema,
  RejectInputDeviceTransferResponseSchema,
  StartChannelResponseSchema,
  StartInputDeviceMaintenanceWindowResponseSchema,
  StartMultiplexResponseSchema,
  StopChannelResponseSchema,
  StopMultiplexResponseSchema,
  TransferInputDeviceResponseSchema,
  UpdateChannelResponseSchema,
  UpdateChannelClassResponseSchema,
  UpdateInputResponseSchema,
  InputDeviceRequestSchema,
  UpdateInputDeviceResponseSchema,
  InputDeviceConfiguredInputSchema,
  IntegerSchema,
  UpdateInputSecurityGroupResponseSchema,
  UpdateMultiplexResponseSchema,
  UpdateMultiplexProgramResponseSchema,
  UpdateReservationResponseSchema,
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

export const prodHandler = new Hono()
  .post(
    '/prod/inputDevices/:inputDeviceId/accept',
    describeRoute({
      operationId: 'AcceptInputDeviceTransfer',
      description:
        'Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AcceptInputDeviceTransferResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/batch/delete',
    describeRoute({
      operationId: 'BatchDelete',
      description: 'Starts delete of resources.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchDeleteResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          channelIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          inputIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          inputSecurityGroupIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/start',
    describeRoute({
      operationId: 'BatchStart',
      description: 'Starts existing resources',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchStartResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          channelIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/stop',
    describeRoute({
      operationId: 'BatchStop',
      description: 'Stops running resources',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchStopResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          channelIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId/schedule',
    describeRoute({
      operationId: 'DescribeSchedule',
      description: 'Get a channel schedule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/prod/channels/:channelId/schedule',
    describeRoute({
      operationId: 'BatchUpdateSchedule',
      description: 'Update a channel schedule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchUpdateScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          creates: Type.Optional(
            Type.Object(
              {
                ScheduleActions: Type.Optional(
                  Type.Intersect([
                    ListOfScheduleActionSchema,
                    Type.Any({ description: 'A list of schedule actions to create.' }),
                  ]),
                ),
              },
              {
                description:
                  'A list of schedule actions to create (in a request) or that have been created (in a response).',
              },
            ),
          ),
          deletes: Type.Optional(
            Type.Object(
              {
                ActionNames: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({ description: 'A list of schedule actions to delete.' }),
                  ]),
                ),
              },
              { description: 'A list of schedule actions to delete.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    describeRoute({
      operationId: 'DeleteSchedule',
      description: 'Delete all schedule actions on a channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteScheduleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    describeRoute({
      operationId: 'CancelInputDeviceTransfer',
      description: 'Cancel an input device transfer that you have requested.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelInputDeviceTransferResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/claimDevice',
    describeRoute({
      operationId: 'ClaimDevice',
      description:
        'Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimDeviceResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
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
          id: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels',
    describeRoute({
      operationId: 'ListChannels',
      description: 'Produces list of channels that have been created',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListChannelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/channels',
    describeRoute({
      operationId: 'CreateChannel',
      description: 'Creates a new channel',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          cdiInputSpecification: Type.Optional(
            Type.Object(
              {
                Resolution: Type.Optional(
                  Type.Intersect([
                    CdiInputResolutionSchema,
                    Type.Any({ description: 'Maximum CDI input resolution' }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for CdiInputSpecification' },
            ),
          ),
          channelClass: Type.Optional(
            Type.Union([Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')], {
              description:
                'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
            }),
          ),
          destinations: Type.Optional(
            Type.Array(OutputDestinationSchema, {
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
          encoderSettings: Type.Optional(
            Type.Object(
              {
                AudioDescriptions: Type.Optional(
                  Type.Intersect([ListOfAudioDescriptionSchema, Type.Any()]),
                ),
                AvailBlanking: Type.Optional(
                  Type.Intersect([
                    AvailBlankingSchema,
                    Type.Any({ description: 'Settings for ad avail blanking.' }),
                  ]),
                ),
                AvailConfiguration: Type.Optional(
                  Type.Intersect([
                    AvailConfigurationSchema,
                    Type.Any({
                      description: 'Event-wide configuration settings for ad avail insertion.',
                    }),
                  ]),
                ),
                BlackoutSlate: Type.Optional(
                  Type.Intersect([
                    BlackoutSlateSchema,
                    Type.Any({ description: 'Settings for blackout slate.' }),
                  ]),
                ),
                CaptionDescriptions: Type.Optional(
                  Type.Intersect([
                    ListOfCaptionDescriptionSchema,
                    Type.Any({ description: 'Settings for caption decriptions' }),
                  ]),
                ),
                FeatureActivations: Type.Optional(
                  Type.Intersect([
                    FeatureActivationsSchema,
                    Type.Any({ description: 'Feature Activations' }),
                  ]),
                ),
                GlobalConfiguration: Type.Optional(
                  Type.Intersect([
                    GlobalConfigurationSchema,
                    Type.Any({
                      description: 'Configuration settings that apply to the event as a whole.',
                    }),
                  ]),
                ),
                MotionGraphicsConfiguration: Type.Optional(
                  Type.Intersect([
                    MotionGraphicsConfigurationSchema,
                    Type.Any({ description: 'Settings for motion graphics.' }),
                  ]),
                ),
                NielsenConfiguration: Type.Optional(
                  Type.Intersect([
                    NielsenConfigurationSchema,
                    Type.Any({ description: 'Nielsen configuration settings.' }),
                  ]),
                ),
                OutputGroups: Type.Optional(Type.Intersect([ListOfOutputGroupSchema, Type.Any()])),
                TimecodeConfig: Type.Optional(
                  Type.Intersect([
                    TimecodeConfigSchema,
                    Type.Any({
                      description:
                        'Contains settings used to acquire and adjust timecode information from inputs.',
                    }),
                  ]),
                ),
                VideoDescriptions: Type.Optional(
                  Type.Intersect([ListOfVideoDescriptionSchema, Type.Any()]),
                ),
              },
              { description: 'Encoder Settings' },
            ),
          ),
          inputAttachments: Type.Optional(
            Type.Array(InputAttachmentSchema, {
              description: 'Placeholder documentation for __listOfInputAttachment',
            }),
          ),
          inputSpecification: Type.Optional(
            Type.Object(
              {
                Codec: Type.Optional(
                  Type.Intersect([InputCodecSchema, Type.Any({ description: 'Input codec' })]),
                ),
                MaximumBitrate: Type.Optional(
                  Type.Intersect([
                    InputMaximumBitrateSchema,
                    Type.Any({ description: 'Maximum input bitrate, categorized coarsely' }),
                  ]),
                ),
                Resolution: Type.Optional(
                  Type.Intersect([
                    InputResolutionSchema,
                    Type.Any({ description: 'Input resolution, categorized coarsely' }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for InputSpecification' },
            ),
          ),
          logLevel: Type.Optional(
            Type.Union(
              [
                Type.Literal('ERROR'),
                Type.Literal('WARNING'),
                Type.Literal('INFO'),
                Type.Literal('DEBUG'),
                Type.Literal('DISABLED'),
              ],
              { description: 'The log level the user wants for their channel.' },
            ),
          ),
          maintenance: Type.Optional(
            Type.Object(
              {
                MaintenanceDay: Type.Optional(
                  Type.Intersect([
                    MaintenanceDaySchema,
                    Type.Any({
                      description:
                        'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    }),
                  ]),
                ),
                MaintenanceStartTime: Type.Optional(
                  Type.Intersect([
                    StringPattern010920300Schema,
                    Type.Any({
                      description:
                        'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for MaintenanceCreateSettings' },
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          requestId: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          reserved: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
          vpc: Type.Optional(
            Type.Object(
              {
                PublicAddressAllocationIds: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                    }),
                  ]),
                ),
                SecurityGroupIds: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                    }),
                  ]),
                ),
                SubnetIds: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs',
    describeRoute({
      operationId: 'ListInputs',
      description: 'Produces list of inputs that have been created',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListInputsResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/inputs',
    describeRoute({
      operationId: 'CreateInput',
      description: 'Create an input',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateInputResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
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
          destinations: Type.Optional(
            Type.Array(InputDestinationRequestSchema, {
              description: 'Placeholder documentation for __listOfInputDestinationRequest',
            }),
          ),
          inputDevices: Type.Optional(
            Type.Array(InputDeviceSettingsSchema, {
              description: 'Placeholder documentation for __listOfInputDeviceSettings',
            }),
          ),
          inputSecurityGroups: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          mediaConnectFlows: Type.Optional(
            Type.Array(MediaConnectFlowRequestSchema, {
              description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          requestId: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          sources: Type.Optional(
            Type.Array(InputSourceRequestSchema, {
              description: 'Placeholder documentation for __listOfInputSourceRequest',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('UDP_PUSH'),
                Type.Literal('RTP_PUSH'),
                Type.Literal('RTMP_PUSH'),
                Type.Literal('RTMP_PULL'),
                Type.Literal('URL_PULL'),
                Type.Literal('MP4_FILE'),
                Type.Literal('MEDIACONNECT'),
                Type.Literal('INPUT_DEVICE'),
                Type.Literal('AWS_CDI'),
                Type.Literal('TS_FILE'),
              ],
              {
                description: 'The different types of inputs that AWS Elemental MediaLive supports.',
              },
            ),
          ),
          vpc: Type.Optional(
            Type.Object(
              {
                SecurityGroupIds: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                    }),
                  ]),
                ),
                SubnetIds: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups',
    describeRoute({
      operationId: 'ListInputSecurityGroups',
      description: 'Produces a list of Input Security Groups for an account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInputSecurityGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/inputSecurityGroups',
    describeRoute({
      operationId: 'CreateInputSecurityGroup',
      description: 'Creates a Input Security Group',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateInputSecurityGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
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
              description: 'Placeholder documentation for Tags',
            }),
          ),
          whitelistRules: Type.Optional(
            Type.Array(InputWhitelistRuleCidrSchema, {
              description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes',
    describeRoute({
      operationId: 'ListMultiplexes',
      description: 'Retrieve a list of the existing multiplexes.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListMultiplexesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/multiplexes',
    describeRoute({
      operationId: 'CreateMultiplex',
      description: 'Create a new multiplex.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          availabilityZones: Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
          multiplexSettings: Type.Object(
            {
              MaximumVideoBufferDelayMilliseconds: Type.Optional(
                Type.Intersect([
                  IntegerMin800Max3000Schema,
                  Type.Any({ description: 'Maximum video buffer delay in milliseconds.' }),
                ]),
              ),
              TransportStreamBitrate: Type.Optional(
                Type.Intersect([
                  IntegerMin1000000Max100000000Schema,
                  Type.Any({ description: 'Transport stream bit rate.' }),
                ]),
              ),
              TransportStreamId: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max65535Schema,
                  Type.Any({ description: 'Transport stream ID.' }),
                ]),
              ),
              TransportStreamReservedBitrate: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max100000000Schema,
                  Type.Any({ description: 'Transport stream reserved bit rate.' }),
                ]),
              ),
            },
            { description: 'Contains configuration for a Multiplex event' },
          ),
          name: Type.String({ description: 'Placeholder documentation for __string' }),
          requestId: Type.String({ description: 'Placeholder documentation for __string' }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    describeRoute({
      operationId: 'ListMultiplexPrograms',
      description: 'List the programs that currently exist for a specific multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListMultiplexProgramsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    describeRoute({
      operationId: 'CreateMultiplexProgram',
      description: 'Create a new program in the multiplex.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMultiplexProgramResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          multiplexProgramSettings: Type.Object(
            {
              PreferredChannelPipeline: Type.Optional(
                Type.Intersect([
                  PreferredChannelPipelineSchema,
                  Type.Any({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
                ]),
              ),
              ProgramNumber: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max65535Schema,
                  Type.Any({ description: 'Unique program number.' }),
                ]),
              ),
              ServiceDescriptor: Type.Optional(
                Type.Intersect([
                  MultiplexProgramServiceDescriptorSchema,
                  Type.Any({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
                ]),
              ),
              VideoSettings: Type.Optional(
                Type.Intersect([
                  MultiplexVideoSettingsSchema,
                  Type.Any({ description: 'Program video settings configuration.' }),
                ]),
              ),
            },
            { description: 'Multiplex Program settings configuration.' },
          ),
          programName: Type.String({ description: 'Placeholder documentation for __string' }),
          requestId: Type.String({ description: 'Placeholder documentation for __string' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs/:inputId/partners',
    describeRoute({
      operationId: 'CreatePartnerInput',
      description: 'Create a partner input',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePartnerInputResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          requestId: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/tags/:resource-arn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Produces list of tags that have been created for a resource',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTagsForResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/tags/:resource-arn',
    describeRoute({
      operationId: 'CreateTags',
      description: 'Create tags for a resource',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId',
    describeRoute({
      operationId: 'DescribeChannel',
      description: 'Gets details about a channel',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/channels/:channelId',
    describeRoute({
      operationId: 'UpdateChannel',
      description: 'Updates a channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cdiInputSpecification: Type.Optional(
            Type.Object(
              {
                Resolution: Type.Optional(
                  Type.Intersect([
                    CdiInputResolutionSchema,
                    Type.Any({ description: 'Maximum CDI input resolution' }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for CdiInputSpecification' },
            ),
          ),
          destinations: Type.Optional(
            Type.Array(OutputDestinationSchema, {
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
          encoderSettings: Type.Optional(
            Type.Object(
              {
                AudioDescriptions: Type.Optional(
                  Type.Intersect([ListOfAudioDescriptionSchema, Type.Any()]),
                ),
                AvailBlanking: Type.Optional(
                  Type.Intersect([
                    AvailBlankingSchema,
                    Type.Any({ description: 'Settings for ad avail blanking.' }),
                  ]),
                ),
                AvailConfiguration: Type.Optional(
                  Type.Intersect([
                    AvailConfigurationSchema,
                    Type.Any({
                      description: 'Event-wide configuration settings for ad avail insertion.',
                    }),
                  ]),
                ),
                BlackoutSlate: Type.Optional(
                  Type.Intersect([
                    BlackoutSlateSchema,
                    Type.Any({ description: 'Settings for blackout slate.' }),
                  ]),
                ),
                CaptionDescriptions: Type.Optional(
                  Type.Intersect([
                    ListOfCaptionDescriptionSchema,
                    Type.Any({ description: 'Settings for caption decriptions' }),
                  ]),
                ),
                FeatureActivations: Type.Optional(
                  Type.Intersect([
                    FeatureActivationsSchema,
                    Type.Any({ description: 'Feature Activations' }),
                  ]),
                ),
                GlobalConfiguration: Type.Optional(
                  Type.Intersect([
                    GlobalConfigurationSchema,
                    Type.Any({
                      description: 'Configuration settings that apply to the event as a whole.',
                    }),
                  ]),
                ),
                MotionGraphicsConfiguration: Type.Optional(
                  Type.Intersect([
                    MotionGraphicsConfigurationSchema,
                    Type.Any({ description: 'Settings for motion graphics.' }),
                  ]),
                ),
                NielsenConfiguration: Type.Optional(
                  Type.Intersect([
                    NielsenConfigurationSchema,
                    Type.Any({ description: 'Nielsen configuration settings.' }),
                  ]),
                ),
                OutputGroups: Type.Optional(Type.Intersect([ListOfOutputGroupSchema, Type.Any()])),
                TimecodeConfig: Type.Optional(
                  Type.Intersect([
                    TimecodeConfigSchema,
                    Type.Any({
                      description:
                        'Contains settings used to acquire and adjust timecode information from inputs.',
                    }),
                  ]),
                ),
                VideoDescriptions: Type.Optional(
                  Type.Intersect([ListOfVideoDescriptionSchema, Type.Any()]),
                ),
              },
              { description: 'Encoder Settings' },
            ),
          ),
          inputAttachments: Type.Optional(
            Type.Array(InputAttachmentSchema, {
              description: 'Placeholder documentation for __listOfInputAttachment',
            }),
          ),
          inputSpecification: Type.Optional(
            Type.Object(
              {
                Codec: Type.Optional(
                  Type.Intersect([InputCodecSchema, Type.Any({ description: 'Input codec' })]),
                ),
                MaximumBitrate: Type.Optional(
                  Type.Intersect([
                    InputMaximumBitrateSchema,
                    Type.Any({ description: 'Maximum input bitrate, categorized coarsely' }),
                  ]),
                ),
                Resolution: Type.Optional(
                  Type.Intersect([
                    InputResolutionSchema,
                    Type.Any({ description: 'Input resolution, categorized coarsely' }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for InputSpecification' },
            ),
          ),
          logLevel: Type.Optional(
            Type.Union(
              [
                Type.Literal('ERROR'),
                Type.Literal('WARNING'),
                Type.Literal('INFO'),
                Type.Literal('DEBUG'),
                Type.Literal('DISABLED'),
              ],
              { description: 'The log level the user wants for their channel.' },
            ),
          ),
          maintenance: Type.Optional(
            Type.Object(
              {
                MaintenanceDay: Type.Optional(
                  Type.Intersect([
                    MaintenanceDaySchema,
                    Type.Any({
                      description:
                        'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    }),
                  ]),
                ),
                MaintenanceScheduledDate: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                    }),
                  ]),
                ),
                MaintenanceStartTime: Type.Optional(
                  Type.Intersect([
                    StringPattern010920300Schema,
                    Type.Any({
                      description:
                        'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    }),
                  ]),
                ),
              },
              { description: 'Placeholder documentation for MaintenanceUpdateSettings' },
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId',
    describeRoute({
      operationId: 'DeleteChannel',
      description: 'Starts deletion of channel. The associated outputs are also deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/inputs/:inputId',
    describeRoute({
      operationId: 'DescribeInput',
      description: 'Produces details about an input',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeInputResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/inputs/:inputId',
    describeRoute({
      operationId: 'UpdateInput',
      description: 'Updates an input.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateInputResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          destinations: Type.Optional(
            Type.Array(InputDestinationRequestSchema, {
              description: 'Placeholder documentation for __listOfInputDestinationRequest',
            }),
          ),
          inputDevices: Type.Optional(
            Type.Array(InputDeviceRequestSchema, {
              description: 'Placeholder documentation for __listOfInputDeviceRequest',
            }),
          ),
          inputSecurityGroups: Type.Optional(
            Type.Array(StringSchema, {
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          mediaConnectFlows: Type.Optional(
            Type.Array(MediaConnectFlowRequestSchema, {
              description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          sources: Type.Optional(
            Type.Array(InputSourceRequestSchema, {
              description: 'Placeholder documentation for __listOfInputSourceRequest',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputs/:inputId',
    describeRoute({
      operationId: 'DeleteInput',
      description: 'Deletes the input end point',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteInputResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    describeRoute({
      operationId: 'DescribeInputSecurityGroup',
      description: 'Produces a summary of an Input Security Group',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeInputSecurityGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputSecurityGroupId: Type.String({
            description: 'Placeholder documentation for __string',
          }),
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
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    describeRoute({
      operationId: 'UpdateInputSecurityGroup',
      description: "Update an Input Security Group's Whilelists.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateInputSecurityGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputSecurityGroupId: Type.String({
            description: 'Placeholder documentation for __string',
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
          whitelistRules: Type.Optional(
            Type.Array(InputWhitelistRuleCidrSchema, {
              description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    describeRoute({
      operationId: 'DeleteInputSecurityGroup',
      description: 'Deletes an Input Security Group',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteInputSecurityGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputSecurityGroupId: Type.String({
            description: 'Placeholder documentation for __string',
          }),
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
    '/prod/multiplexes/:multiplexId',
    describeRoute({
      operationId: 'DescribeMultiplex',
      description: 'Gets details about a multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/multiplexes/:multiplexId',
    describeRoute({
      operationId: 'UpdateMultiplex',
      description: 'Updates a multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          multiplexSettings: Type.Optional(
            Type.Object(
              {
                MaximumVideoBufferDelayMilliseconds: Type.Optional(
                  Type.Intersect([
                    IntegerMin800Max3000Schema,
                    Type.Any({ description: 'Maximum video buffer delay in milliseconds.' }),
                  ]),
                ),
                TransportStreamBitrate: Type.Optional(
                  Type.Intersect([
                    IntegerMin1000000Max100000000Schema,
                    Type.Any({ description: 'Transport stream bit rate.' }),
                  ]),
                ),
                TransportStreamId: Type.Optional(
                  Type.Intersect([
                    IntegerMin0Max65535Schema,
                    Type.Any({ description: 'Transport stream ID.' }),
                  ]),
                ),
                TransportStreamReservedBitrate: Type.Optional(
                  Type.Intersect([
                    IntegerMin0Max100000000Schema,
                    Type.Any({ description: 'Transport stream reserved bit rate.' }),
                  ]),
                ),
              },
              { description: 'Contains configuration for a Multiplex event' },
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    describeRoute({
      operationId: 'DeleteMultiplex',
      description: 'Delete a multiplex. The multiplex must be idle.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/multiplexes/:multiplexId/programs/:programName',
    describeRoute({
      operationId: 'DescribeMultiplexProgram',
      description: 'Get the details for a program in a multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeMultiplexProgramResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
          programName: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/multiplexes/:multiplexId/programs/:programName',
    describeRoute({
      operationId: 'UpdateMultiplexProgram',
      description: 'Update a program in a multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateMultiplexProgramResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
          programName: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          multiplexProgramSettings: Type.Optional(
            Type.Object(
              {
                PreferredChannelPipeline: Type.Optional(
                  Type.Intersect([
                    PreferredChannelPipelineSchema,
                    Type.Any({
                      description:
                        'Indicates which pipeline is preferred by the multiplex for program ingest.',
                    }),
                  ]),
                ),
                ProgramNumber: Type.Optional(
                  Type.Intersect([
                    IntegerMin0Max65535Schema,
                    Type.Any({ description: 'Unique program number.' }),
                  ]),
                ),
                ServiceDescriptor: Type.Optional(
                  Type.Intersect([
                    MultiplexProgramServiceDescriptorSchema,
                    Type.Any({
                      description:
                        'Transport stream service descriptor configuration for the Multiplex program.',
                    }),
                  ]),
                ),
                VideoSettings: Type.Optional(
                  Type.Intersect([
                    MultiplexVideoSettingsSchema,
                    Type.Any({ description: 'Program video settings configuration.' }),
                  ]),
                ),
              },
              { description: 'Multiplex Program settings configuration.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    describeRoute({
      operationId: 'DeleteMultiplexProgram',
      description: 'Delete a program from a multiplex.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteMultiplexProgramResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
          programName: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/reservations/:reservationId',
    describeRoute({
      operationId: 'DescribeReservation',
      description: 'Get details for a reservation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeReservationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/reservations/:reservationId',
    describeRoute({
      operationId: 'UpdateReservation',
      description: 'Update reservation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateReservationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          renewalSettings: Type.Optional(
            Type.Object(
              {
                AutomaticRenewal: Type.Optional(
                  Type.Intersect([
                    ReservationAutomaticRenewalSchema,
                    Type.Any({ description: 'Automatic renewal status for the reservation' }),
                  ]),
                ),
                RenewalCount: Type.Optional(
                  Type.Intersect([
                    IntegerMin1Schema,
                    Type.Any({ description: 'Count for the reservation renewal' }),
                  ]),
                ),
              },
              { description: 'The Renewal settings for Reservations' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/reservations/:reservationId',
    describeRoute({
      operationId: 'DeleteReservation',
      description: 'Delete an expired reservation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteReservationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    describeRoute({
      operationId: 'DeleteTags',
      description: 'Removes tags for a resource',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tagKeys: Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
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
    '/prod/inputDevices/:inputDeviceId',
    describeRoute({
      operationId: 'DescribeInputDevice',
      description: 'Gets the details for the input device',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeInputDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/inputDevices/:inputDeviceId',
    describeRoute({
      operationId: 'UpdateInputDevice',
      description: 'Updates the parameters for the input device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateInputDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          hdDeviceSettings: Type.Optional(
            Type.Object(
              {
                ConfiguredInput: Type.Optional(
                  Type.Intersect([
                    InputDeviceConfiguredInputSchema,
                    Type.Any({
                      description:
                        "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    }),
                  ]),
                ),
                MaxBitrate: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description:
                        'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    }),
                  ]),
                ),
                LatencyMs: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description: "The Link device's buffer size (latency) in milliseconds (ms).",
                    }),
                  ]),
                ),
              },
              { description: 'Configurable settings for the input device.' },
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          uhdDeviceSettings: Type.Optional(
            Type.Object(
              {
                ConfiguredInput: Type.Optional(
                  Type.Intersect([
                    InputDeviceConfiguredInputSchema,
                    Type.Any({
                      description:
                        "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    }),
                  ]),
                ),
                MaxBitrate: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description:
                        'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    }),
                  ]),
                ),
                LatencyMs: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description: "The Link device's buffer size (latency) in milliseconds (ms).",
                    }),
                  ]),
                ),
              },
              { description: 'Configurable settings for the input device.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    describeRoute({
      operationId: 'DescribeInputDeviceThumbnail',
      description: 'Get the latest thumbnail data for the input device.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeInputDeviceThumbnailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
          accept: Type.Literal('image/jpeg', {
            description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings/:offeringId',
    describeRoute({
      operationId: 'DescribeOffering',
      description: 'Get details for an offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeOfferingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          offeringId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    '/prod/inputDeviceTransfers#transferType',
    describeRoute({
      operationId: 'ListInputDeviceTransfers',
      description:
        'List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInputDeviceTransfersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          transferType: Type.String({ description: 'Placeholder documentation for __string' }),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/prod/inputDevices',
    describeRoute({
      operationId: 'ListInputDevices',
      description: 'List input devices',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInputDevicesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/prod/offerings',
    describeRoute({
      operationId: 'ListOfferings',
      description: 'List offerings available for purchase.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListOfferingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          channelClass: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          channelConfiguration: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          codec: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          duration: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maximumBitrate: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          maximumFramerate: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          resolution: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          resourceType: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          specialFeature: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          videoQuality: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/prod/reservations',
    describeRoute({
      operationId: 'ListReservations',
      description: 'List purchased reservations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListReservationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          channelClass: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          codec: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maximumBitrate: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          maximumFramerate: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          resolution: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          resourceType: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          specialFeature: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          videoQuality: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .post(
    '/prod/offerings/:offeringId/purchase',
    describeRoute({
      operationId: 'PurchaseOffering',
      description: 'Purchase an offering and create a reservation.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PurchaseOfferingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          offeringId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Integer({
            minimum: 1,
            description: 'Placeholder documentation for __integerMin1',
          }),
          name: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          renewalSettings: Type.Optional(
            Type.Object(
              {
                AutomaticRenewal: Type.Optional(
                  Type.Intersect([
                    ReservationAutomaticRenewalSchema,
                    Type.Any({ description: 'Automatic renewal status for the reservation' }),
                  ]),
                ),
                RenewalCount: Type.Optional(
                  Type.Intersect([
                    IntegerMin1Schema,
                    Type.Any({ description: 'Count for the reservation renewal' }),
                  ]),
                ),
              },
              { description: 'The Renewal settings for Reservations' },
            ),
          ),
          requestId: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          start: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    describeRoute({
      operationId: 'RebootInputDevice',
      description:
        'Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RebootInputDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Type.Union([Type.Literal('NO'), Type.Literal('YES')], {
              description: 'Whether or not to force reboot the input device.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    describeRoute({
      operationId: 'RejectInputDeviceTransfer',
      description: 'Reject the transfer of the specified input device to your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RejectInputDeviceTransferResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/channels/:channelId/start',
    describeRoute({
      operationId: 'StartChannel',
      description: 'Starts an existing channel',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    describeRoute({
      operationId: 'StartInputDeviceMaintenanceWindow',
      description:
        'Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartInputDeviceMaintenanceWindowResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/multiplexes/:multiplexId/start',
    describeRoute({
      operationId: 'StartMultiplex',
      description:
        'Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/channels/:channelId/stop',
    describeRoute({
      operationId: 'StopChannel',
      description: 'Stops a running channel',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StopChannelResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    describeRoute({
      operationId: 'StopMultiplex',
      description:
        "Stops a running multiplex. If the multiplex isn't running, this action has no effect.",
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopMultiplexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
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
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    describeRoute({
      operationId: 'TransferInputDevice',
      description:
        'Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferInputDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          targetCustomerId: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          targetRegion: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
          transferMessage: Type.Optional(
            Type.String({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    describeRoute({
      operationId: 'UpdateChannelClass',
      description: 'Changes the class of the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChannelClassResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ description: 'Placeholder documentation for __string' }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channelClass: Type.Union([Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')], {
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
          destinations: Type.Optional(
            Type.Array(OutputDestinationSchema, {
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
