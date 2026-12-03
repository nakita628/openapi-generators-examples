import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'inputIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'inputSecurityGroupIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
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
    validator(
      'json',
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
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
    validator(
      'json',
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'creates?': type({
          'ScheduleActions?': type(ListOfScheduleActionSchema).and(
            type('unknown').describe('A list of schedule actions to create.'),
          ),
        }).describe(
          'A list of schedule actions to create (in a request) or that have been created (in a response).',
        ),
        'deletes?': type({
          'ActionNames?': type(ListOfStringSchema).and(
            type('unknown').describe('A list of schedule actions to delete.'),
          ),
        }).describe('A list of schedule actions to delete.'),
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({ 'id?': type('string').describe('Placeholder documentation for __string') }),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'cdiInputSpecification?': type({
          'Resolution?': type(CdiInputResolutionSchema).and(
            type('unknown').describe('Maximum CDI input resolution'),
          ),
        }).describe('Placeholder documentation for CdiInputSpecification'),
        'channelClass?': type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
        'encoderSettings?': type({
          'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
          'AvailBlanking?': type(AvailBlankingSchema).and(
            type('unknown').describe('Settings for ad avail blanking.'),
          ),
          'AvailConfiguration?': type(AvailConfigurationSchema).and(
            type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
          ),
          'BlackoutSlate?': type(BlackoutSlateSchema).and(
            type('unknown').describe('Settings for blackout slate.'),
          ),
          'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
            type('unknown').describe('Settings for caption decriptions'),
          ),
          'FeatureActivations?': type(FeatureActivationsSchema).and(
            type('unknown').describe('Feature Activations'),
          ),
          'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
            type('unknown').describe('Configuration settings that apply to the event as a whole.'),
          ),
          'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
            type('unknown').describe('Settings for motion graphics.'),
          ),
          'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
            type('unknown').describe('Nielsen configuration settings.'),
          ),
          'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
          'TimecodeConfig?': type(TimecodeConfigSchema).and(
            type('unknown').describe(
              'Contains settings used to acquire and adjust timecode information from inputs.',
            ),
          ),
          'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
        }).describe('Encoder Settings'),
        'inputAttachments?': type(InputAttachmentSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputAttachment'),
        'inputSpecification?': type({
          'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
          'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
            type('unknown').describe('Maximum input bitrate, categorized coarsely'),
          ),
          'Resolution?': type(InputResolutionSchema).and(
            type('unknown').describe('Input resolution, categorized coarsely'),
          ),
        }).describe('Placeholder documentation for InputSpecification'),
        'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
          'The log level the user wants for their channel.',
        ),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
            ),
          ),
          'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
            type('unknown').describe(
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
            ),
          ),
        }).describe('Placeholder documentation for MaintenanceCreateSettings'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'reserved?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'vpc?': type({
          'PublicAddressAllocationIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
            ),
          ),
          'SecurityGroupIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
            ),
          ),
          'SubnetIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
            ),
          ),
        }).describe(
          'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
        ),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'destinations?': type(InputDestinationRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDestinationRequest'),
        'inputDevices?': type(InputDeviceSettingsSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDeviceSettings'),
        'inputSecurityGroups?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'sources?': type(InputSourceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputSourceRequest'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'type?': type(
          "'UDP_PUSH' | 'RTP_PUSH' | 'RTMP_PUSH' | 'RTMP_PULL' | 'URL_PULL' | 'MP4_FILE' | 'MEDIACONNECT' | 'INPUT_DEVICE' | 'AWS_CDI' | 'TS_FILE'",
        ).describe('The different types of inputs that AWS Elemental MediaLive supports.'),
        'vpc?': type({
          'SecurityGroupIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
            ),
          ),
          'SubnetIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
            ),
          ),
        }).describe(
          'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
        ),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        availabilityZones: type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        multiplexSettings: type({
          'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
            type('unknown').describe('Maximum video buffer delay in milliseconds.'),
          ),
          'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
            type('unknown').describe('Transport stream bit rate.'),
          ),
          'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Transport stream ID.'),
          ),
          'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
            type('unknown').describe('Transport stream reserved bit rate.'),
          ),
        }).describe('Contains configuration for a Multiplex event'),
        name: type('string').describe('Placeholder documentation for __string'),
        requestId: type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        multiplexProgramSettings: type({
          'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
            type('unknown').describe(
              'Indicates which pipeline is preferred by the multiplex for program ingest.',
            ),
          ),
          'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Unique program number.'),
          ),
          'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
            type('unknown').describe(
              'Transport stream service descriptor configuration for the Multiplex program.',
            ),
          ),
          'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
            type('unknown').describe('Program video settings configuration.'),
          ),
        }).describe('Multiplex Program settings configuration.'),
        programName: type('string').describe('Placeholder documentation for __string'),
        requestId: type('string').describe('Placeholder documentation for __string'),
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
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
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
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'cdiInputSpecification?': type({
          'Resolution?': type(CdiInputResolutionSchema).and(
            type('unknown').describe('Maximum CDI input resolution'),
          ),
        }).describe('Placeholder documentation for CdiInputSpecification'),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
        'encoderSettings?': type({
          'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
          'AvailBlanking?': type(AvailBlankingSchema).and(
            type('unknown').describe('Settings for ad avail blanking.'),
          ),
          'AvailConfiguration?': type(AvailConfigurationSchema).and(
            type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
          ),
          'BlackoutSlate?': type(BlackoutSlateSchema).and(
            type('unknown').describe('Settings for blackout slate.'),
          ),
          'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
            type('unknown').describe('Settings for caption decriptions'),
          ),
          'FeatureActivations?': type(FeatureActivationsSchema).and(
            type('unknown').describe('Feature Activations'),
          ),
          'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
            type('unknown').describe('Configuration settings that apply to the event as a whole.'),
          ),
          'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
            type('unknown').describe('Settings for motion graphics.'),
          ),
          'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
            type('unknown').describe('Nielsen configuration settings.'),
          ),
          'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
          'TimecodeConfig?': type(TimecodeConfigSchema).and(
            type('unknown').describe(
              'Contains settings used to acquire and adjust timecode information from inputs.',
            ),
          ),
          'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
        }).describe('Encoder Settings'),
        'inputAttachments?': type(InputAttachmentSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputAttachment'),
        'inputSpecification?': type({
          'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
          'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
            type('unknown').describe('Maximum input bitrate, categorized coarsely'),
          ),
          'Resolution?': type(InputResolutionSchema).and(
            type('unknown').describe('Input resolution, categorized coarsely'),
          ),
        }).describe('Placeholder documentation for InputSpecification'),
        'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
          'The log level the user wants for their channel.',
        ),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
            ),
          ),
          'MaintenanceScheduledDate?': type(StringSchema).and(
            type('unknown').describe(
              'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
            ),
          ),
          'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
            type('unknown').describe(
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
            ),
          ),
        }).describe('Placeholder documentation for MaintenanceUpdateSettings'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'destinations?': type(InputDestinationRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDestinationRequest'),
        'inputDevices?': type(InputDeviceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDeviceRequest'),
        'inputSecurityGroups?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'sources?': type(InputSourceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputSourceRequest'),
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
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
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
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'multiplexSettings?': type({
          'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
            type('unknown').describe('Maximum video buffer delay in milliseconds.'),
          ),
          'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
            type('unknown').describe('Transport stream bit rate.'),
          ),
          'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Transport stream ID.'),
          ),
          'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
            type('unknown').describe('Transport stream reserved bit rate.'),
          ),
        }).describe('Contains configuration for a Multiplex event'),
        'name?': type('string').describe('Placeholder documentation for __string'),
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'multiplexProgramSettings?': type({
          'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
            type('unknown').describe(
              'Indicates which pipeline is preferred by the multiplex for program ingest.',
            ),
          ),
          'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Unique program number.'),
          ),
          'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
            type('unknown').describe(
              'Transport stream service descriptor configuration for the Multiplex program.',
            ),
          ),
          'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
            type('unknown').describe('Program video settings configuration.'),
          ),
        }).describe('Multiplex Program settings configuration.'),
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
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    validator(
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
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'name?': type('string').describe('Placeholder documentation for __string'),
        'renewalSettings?': type({
          'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
            type('unknown').describe('Automatic renewal status for the reservation'),
          ),
          'RenewalCount?': type(IntegerMin1Schema).and(
            type('unknown').describe('Count for the reservation renewal'),
          ),
        }).describe('The Renewal settings for Reservations'),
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
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
      'query',
      type({
        tagKeys: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(StringSchema).array(),
          )
          .describe('Placeholder documentation for __listOf__string'),
      }),
    ),
    validator(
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'hdDeviceSettings?': type({
          'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
            type('unknown').describe(
              "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
            ),
          ),
          'LatencyMs?': type(IntegerSchema).and(
            type('unknown').describe(
              "The Link device's buffer size (latency) in milliseconds (ms).",
            ),
          ),
        }).describe('Configurable settings for the input device.'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'uhdDeviceSettings?': type({
          'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
            type('unknown').describe(
              "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
            ),
          ),
          'LatencyMs?': type(IntegerSchema).and(
            type('unknown').describe(
              "The Link device's buffer size (latency) in milliseconds (ms).",
            ),
          ),
        }).describe('Configurable settings for the input device.'),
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        accept: type("'image/jpeg'").describe(
          'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
        ),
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
      type({ offeringId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        transferType: type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'channelConfiguration?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'duration?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
        'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'resolution?': type('string').describe('Placeholder documentation for __string'),
        'resourceType?': type('string').describe('Placeholder documentation for __string'),
        'specialFeature?': type('string').describe('Placeholder documentation for __string'),
        'videoQuality?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
        'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'resolution?': type('string').describe('Placeholder documentation for __string'),
        'resourceType?': type('string').describe('Placeholder documentation for __string'),
        'specialFeature?': type('string').describe('Placeholder documentation for __string'),
        'videoQuality?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
      type({ offeringId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        count: type('number.integer >= 1').describe('Placeholder documentation for __integerMin1'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'renewalSettings?': type({
          'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
            type('unknown').describe('Automatic renewal status for the reservation'),
          ),
          'RenewalCount?': type(IntegerMin1Schema).and(
            type('unknown').describe('Count for the reservation renewal'),
          ),
        }).describe('The Renewal settings for Reservations'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'start?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'force?': type("'NO' | 'YES'").describe('Whether or not to force reboot the input device.'),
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        'targetCustomerId?': type('string').describe('Placeholder documentation for __string'),
        'targetRegion?': type('string').describe('Placeholder documentation for __string'),
        'transferMessage?': type('string').describe('Placeholder documentation for __string'),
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
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    validator(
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
    validator(
      'json',
      type({
        channelClass: type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
