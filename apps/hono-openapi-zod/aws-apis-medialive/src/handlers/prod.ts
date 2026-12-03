import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(AcceptInputDeviceTransferResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BatchDeleteResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputSecurityGroupIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BatchStartResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BatchStopResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeScheduleResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BatchUpdateScheduleResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        creates: z
          .object({
            ScheduleActions: z
              .intersection(
                ListOfScheduleActionSchema,
                z.any().meta({ description: 'A list of schedule actions to create.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
          })
          .exactOptional(),
        deletes: z
          .object({
            ActionNames: z
              .intersection(
                ListOfStringSchema,
                z.any().meta({ description: 'A list of schedule actions to delete.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A list of schedule actions to delete.' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteScheduleResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(CancelInputDeviceTransferResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ClaimDeviceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        id: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListChannelsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
          .exactOptional(),
        maintenance: z
          .object({
            MaintenanceDay: z
              .intersection(
                MaintenanceDaySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceCreateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        reserved: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        vpc: z
          .object({
            PublicAddressAllocationIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                  }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListInputsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateInputResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceSettingsSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceSettings' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        type: z
          .enum([
            'UDP_PUSH',
            'RTP_PUSH',
            'RTMP_PUSH',
            'RTMP_PULL',
            'URL_PULL',
            'MP4_FILE',
            'MEDIACONNECT',
            'INPUT_DEVICE',
            'AWS_CDI',
            'TS_FILE',
          ])
          .meta({
            description: 'The different types of inputs that AWS Elemental MediaLive supports.',
          })
          .exactOptional(),
        vpc: z
          .object({
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(ListInputSecurityGroupsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(CreateInputSecurityGroupResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListMultiplexesResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        availabilityZones: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' }),
        name: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(ListMultiplexProgramsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(CreateMultiplexProgramResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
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
          content: { 'application/json': { schema: resolver(CreatePartnerInputResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
          .exactOptional(),
        maintenance: z
          .object({
            MaintenanceDay: z
              .intersection(
                MaintenanceDaySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
            MaintenanceScheduledDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceUpdateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeInputResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateInputResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceRequest' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteInputResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(DescribeInputSecurityGroupResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(UpdateInputSecurityGroupResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(DeleteInputSecurityGroupResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(DescribeMultiplexProgramResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(UpdateMultiplexProgramResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(DeleteMultiplexProgramResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeReservationResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateReservationResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteReservationResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'query',
      z.object({
        tagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeInputDeviceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateInputDeviceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        hdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
              )
              .exactOptional(),
            MaxBitrate: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        uhdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
              )
              .exactOptional(),
            MaxBitrate: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(DescribeInputDeviceThumbnailResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        accept: z
          .literal('image/jpeg')
          .meta({
            description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
          }),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeOfferingResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(ListInputDeviceTransfersResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferType: z.string().meta({ description: 'Placeholder documentation for __string' }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListInputDevicesResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListOfferingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        channelConfiguration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListReservationsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PurchaseOfferingResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        count: z.int().min(1).meta({ description: 'Placeholder documentation for __integerMin1' }),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        start: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RebootInputDeviceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        force: z
          .enum(['NO', 'YES'])
          .meta({ description: 'Whether or not to force reboot the input device.' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(RejectInputDeviceTransferResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StartChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
              schema: resolver(StartInputDeviceMaintenanceWindowResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StartMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StopChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StopMultiplexResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TransferInputDeviceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        targetCustomerId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        targetRegion: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferMessage: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateChannelClassResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadGatewayException',
          content: { 'application/json': { schema: resolver(BadGatewayExceptionSchema) } },
        },
        '485': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '486': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
