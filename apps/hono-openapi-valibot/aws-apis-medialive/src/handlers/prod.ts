import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputSecurityGroupIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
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
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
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
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          creates: v.pipe(
            v.partial(
              v.object({
                ScheduleActions: v.intersect([
                  ListOfScheduleActionSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to create.')),
                ]),
              }),
            ),
            v.description(
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
            ),
          ),
          deletes: v.pipe(
            v.partial(
              v.object({
                ActionNames: v.intersect([
                  ListOfStringSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to delete.')),
                ]),
              }),
            ),
            v.description('A list of schedule actions to delete.'),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          id: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          cdiInputSpecification: v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
          channelClass: v.pipe(
            v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
            v.description(
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
            ),
          ),
          destinations: v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
          encoderSettings: v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
          inputAttachments: v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
          inputSpecification: v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
          logLevel: v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceCreateSettings'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          reserved: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                PublicAddressAllocationIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                    ),
                  ),
                ]),
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          destinations: v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
          inputDevices: v.pipe(
            v.array(InputDeviceSettingsSchema),
            v.description('Placeholder documentation for __listOfInputDeviceSettings'),
          ),
          inputSecurityGroups: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          mediaConnectFlows: v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          sources: v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
          ),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          type: v.pipe(
            v.picklist([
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
            ]),
            v.description('The different types of inputs that AWS Elemental MediaLive supports.'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          whitelistRules: v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
        availabilityZones: v.pipe(
          v.array(StringSchema),
          v.description('Placeholder documentation for __listOf__string'),
        ),
        multiplexSettings: v.pipe(
          v.partial(
            v.object({
              MaximumVideoBufferDelayMilliseconds: v.intersect([
                IntegerMin800Max3000Schema,
                v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
              ]),
              TransportStreamBitrate: v.intersect([
                IntegerMin1000000Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream bit rate.')),
              ]),
              TransportStreamId: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Transport stream ID.')),
              ]),
              TransportStreamReservedBitrate: v.intersect([
                IntegerMin0Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
              ]),
            }),
          ),
          v.description('Contains configuration for a Multiplex event'),
        ),
        name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
        multiplexProgramSettings: v.pipe(
          v.partial(
            v.object({
              PreferredChannelPipeline: v.intersect([
                PreferredChannelPipelineSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  ),
                ),
              ]),
              ProgramNumber: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Unique program number.')),
              ]),
              ServiceDescriptor: v.intersect([
                MultiplexProgramServiceDescriptorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Transport stream service descriptor configuration for the Multiplex program.',
                  ),
                ),
              ]),
              VideoSettings: v.intersect([
                MultiplexVideoSettingsSchema,
                v.pipe(v.any(), v.description('Program video settings configuration.')),
              ]),
            }),
          ),
          v.description('Multiplex Program settings configuration.'),
        ),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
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
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          cdiInputSpecification: v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
          destinations: v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
          encoderSettings: v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
          inputAttachments: v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
          inputSpecification: v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
          logLevel: v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceScheduledDate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceUpdateSettings'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          destinations: v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
          inputDevices: v.pipe(
            v.array(InputDeviceRequestSchema),
            v.description('Placeholder documentation for __listOfInputDeviceRequest'),
          ),
          inputSecurityGroups: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          mediaConnectFlows: v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          sources: v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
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
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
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
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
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
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          whitelistRules: v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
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
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          multiplexSettings: v.pipe(
            v.partial(
              v.object({
                MaximumVideoBufferDelayMilliseconds: v.intersect([
                  IntegerMin800Max3000Schema,
                  v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
                ]),
                TransportStreamBitrate: v.intersect([
                  IntegerMin1000000Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream bit rate.')),
                ]),
                TransportStreamId: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Transport stream ID.')),
                ]),
                TransportStreamReservedBitrate: v.intersect([
                  IntegerMin0Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
                ]),
              }),
            ),
            v.description('Contains configuration for a Multiplex event'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          multiplexProgramSettings: v.pipe(
            v.partial(
              v.object({
                PreferredChannelPipeline: v.intersect([
                  PreferredChannelPipelineSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                    ),
                  ),
                ]),
                ProgramNumber: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Unique program number.')),
                ]),
                ServiceDescriptor: v.intersect([
                  MultiplexProgramServiceDescriptorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Transport stream service descriptor configuration for the Multiplex program.',
                    ),
                  ),
                ]),
                VideoSettings: v.intersect([
                  MultiplexVideoSettingsSchema,
                  v.pipe(v.any(), v.description('Program video settings configuration.')),
                ]),
              }),
            ),
            v.description('Multiplex Program settings configuration.'),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          renewalSettings: v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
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
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    validator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
          v.description('Placeholder documentation for __listOf__string'),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          hdDeviceSettings: v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          uhdDeviceSettings: v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        accept: v.pipe(
          v.literal('image/jpeg'),
          v.description('The HTTP Accept header. Indicates the requested type fothe thumbnail.'),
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
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        transferType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          channelConfiguration: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          duration: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Placeholder documentation for __integerMin1'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        renewalSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        start: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          force: v.pipe(
            v.picklist(['NO', 'YES']),
            v.description('Whether or not to force reboot the input device.'),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
          targetCustomerId: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          targetRegion: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          transferMessage: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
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
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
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
        channelClass: v.pipe(
          v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
          v.description(
            'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          ),
        ),
        destinations: v.optional(
          v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
