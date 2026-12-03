import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateAppResponseSchema,
  StringSchema,
  MapOfStringSchema,
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  PayloadTooLargeExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  MethodNotAllowedExceptionSchema,
  TooManyRequestsExceptionSchema,
  CreateCampaignResponseSchema,
  ListOfWriteTreatmentResourceSchema,
  CustomDeliveryConfigurationSchema,
  IntegerSchema,
  CampaignHookSchema,
  BooleanSchema,
  CampaignLimitsSchema,
  MessageConfigurationSchema,
  ScheduleSchema,
  TemplateConfigurationSchema,
  CreateEmailTemplateResponseSchema,
  CreateExportJobResponseSchema,
  CreateImportJobResponseSchema,
  FormatSchema,
  CreateInAppTemplateResponseSchema,
  ListOfInAppMessageContentSchema,
  LayoutSchema,
  CreateJourneyResponseSchema,
  MapOfActivitySchema,
  JourneyLimitsSchema,
  QuietTimeSchema,
  JourneyScheduleSchema,
  StartConditionSchema,
  StateSchema,
  JourneyChannelSettingsSchema,
  OpenHoursSchema,
  ClosedDaysSchema,
  CreatePushTemplateResponseSchema,
  AndroidPushNotificationTemplateSchema,
  APNSPushNotificationTemplateSchema,
  DefaultPushNotificationTemplateSchema,
  CreateRecommenderConfigurationResponseSchema,
  CreateSegmentResponseSchema,
  SegmentDimensionsSchema,
  SegmentGroupListSchema,
  CreateSmsTemplateResponseSchema,
  CreateVoiceTemplateResponseSchema,
  DeleteAdmChannelResponseSchema,
  DeleteApnsChannelResponseSchema,
  DeleteApnsSandboxChannelResponseSchema,
  DeleteApnsVoipChannelResponseSchema,
  DeleteApnsVoipSandboxChannelResponseSchema,
  DeleteAppResponseSchema,
  DeleteBaiduChannelResponseSchema,
  DeleteCampaignResponseSchema,
  DeleteEmailChannelResponseSchema,
  DeleteEmailTemplateResponseSchema,
  DeleteEndpointResponseSchema,
  DeleteEventStreamResponseSchema,
  DeleteGcmChannelResponseSchema,
  DeleteInAppTemplateResponseSchema,
  DeleteJourneyResponseSchema,
  DeletePushTemplateResponseSchema,
  DeleteRecommenderConfigurationResponseSchema,
  DeleteSegmentResponseSchema,
  DeleteSmsChannelResponseSchema,
  DeleteSmsTemplateResponseSchema,
  DeleteUserEndpointsResponseSchema,
  DeleteVoiceChannelResponseSchema,
  DeleteVoiceTemplateResponseSchema,
  GetAdmChannelResponseSchema,
  GetApnsChannelResponseSchema,
  GetApnsSandboxChannelResponseSchema,
  GetApnsVoipChannelResponseSchema,
  GetApnsVoipSandboxChannelResponseSchema,
  GetAppResponseSchema,
  GetApplicationDateRangeKpiResponseSchema,
  GetApplicationSettingsResponseSchema,
  GetAppsResponseSchema,
  GetBaiduChannelResponseSchema,
  GetCampaignResponseSchema,
  GetCampaignActivitiesResponseSchema,
  GetCampaignDateRangeKpiResponseSchema,
  GetCampaignVersionResponseSchema,
  GetCampaignVersionsResponseSchema,
  GetCampaignsResponseSchema,
  GetChannelsResponseSchema,
  GetEmailChannelResponseSchema,
  GetEmailTemplateResponseSchema,
  GetEndpointResponseSchema,
  GetEventStreamResponseSchema,
  GetExportJobResponseSchema,
  GetExportJobsResponseSchema,
  GetGcmChannelResponseSchema,
  GetImportJobResponseSchema,
  GetImportJobsResponseSchema,
  GetInAppMessagesResponseSchema,
  GetInAppTemplateResponseSchema,
  GetJourneyResponseSchema,
  GetJourneyDateRangeKpiResponseSchema,
  GetJourneyExecutionActivityMetricsResponseSchema,
  GetJourneyExecutionMetricsResponseSchema,
  GetPushTemplateResponseSchema,
  GetRecommenderConfigurationResponseSchema,
  GetRecommenderConfigurationsResponseSchema,
  GetSegmentResponseSchema,
  GetSegmentExportJobsResponseSchema,
  GetSegmentImportJobsResponseSchema,
  GetSegmentVersionResponseSchema,
  GetSegmentVersionsResponseSchema,
  GetSegmentsResponseSchema,
  GetSmsChannelResponseSchema,
  GetSmsTemplateResponseSchema,
  GetUserEndpointsResponseSchema,
  GetVoiceChannelResponseSchema,
  GetVoiceTemplateResponseSchema,
  ListJourneysResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTemplateVersionsResponseSchema,
  ListTemplatesResponseSchema,
  PhoneNumberValidateResponseSchema,
  PutEventStreamResponseSchema,
  PutEventsResponseSchema,
  MapOfEventsBatchSchema,
  RemoveAttributesResponseSchema,
  ListOfStringSchema,
  SendMessagesResponseSchema,
  MapOfAddressConfigurationSchema,
  MapOfEndpointSendConfigurationSchema,
  DirectMessageConfigurationSchema,
  SendOTPMessageResponseSchema,
  SendUsersMessagesResponseSchema,
  UpdateAdmChannelResponseSchema,
  UpdateApnsChannelResponseSchema,
  UpdateApnsSandboxChannelResponseSchema,
  UpdateApnsVoipChannelResponseSchema,
  UpdateApnsVoipSandboxChannelResponseSchema,
  UpdateApplicationSettingsResponseSchema,
  UpdateBaiduChannelResponseSchema,
  UpdateCampaignResponseSchema,
  UpdateEmailChannelResponseSchema,
  UpdateEmailTemplateResponseSchema,
  UpdateEndpointResponseSchema,
  MapOfListOfStringSchema,
  ChannelTypeSchema,
  EndpointDemographicSchema,
  EndpointLocationSchema,
  MapOfDoubleSchema,
  EndpointUserSchema,
  UpdateEndpointsBatchResponseSchema,
  ListOfEndpointBatchItemSchema,
  UpdateGcmChannelResponseSchema,
  UpdateInAppTemplateResponseSchema,
  UpdateJourneyResponseSchema,
  ConflictExceptionSchema,
  UpdateJourneyStateResponseSchema,
  UpdatePushTemplateResponseSchema,
  UpdateRecommenderConfigurationResponseSchema,
  UpdateSegmentResponseSchema,
  UpdateSmsChannelResponseSchema,
  UpdateSmsTemplateResponseSchema,
  UpdateTemplateActiveVersionResponseSchema,
  UpdateVoiceChannelResponseSchema,
  UpdateVoiceTemplateResponseSchema,
  VerifyOTPMessageResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/apps',
    describeRoute({
      operationId: 'GetApps',
      description:
        'Retrieves information about all the applications that are associated with your Amazon Pinpoint account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAppsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps',
    describeRoute({
      operationId: 'CreateApp',
      description: ' <p>Creates an application.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateAppResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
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
        CreateApplicationRequest: z
          .object({
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the display name of an application and the tags to associate with the application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:application-id/campaigns',
    describeRoute({
      operationId: 'GetCampaigns',
      description:
        'Retrieves information about the status, configuration, and other settings for all the campaigns that are associated with an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCampaignsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/campaigns',
    describeRoute({
      operationId: 'CreateCampaign',
      description:
        'Creates a new campaign for an application or updates the settings of an existing campaign for an application.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateCampaignResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        WriteCampaignRequest: z
          .object({
            AdditionalTreatments: z
              .intersection(
                ListOfWriteTreatmentResourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
                  }),
              )
              .exactOptional(),
            CustomDeliveryConfiguration: z
              .intersection(
                CustomDeliveryConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
                  }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the campaign.' }),
              )
              .exactOptional(),
            HoldoutPercent: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
                  }),
              )
              .exactOptional(),
            Hook: z
              .intersection(
                CampaignHookSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
                  }),
              )
              .exactOptional(),
            IsPaused: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
                  }),
              )
              .exactOptional(),
            Limits: z
              .intersection(
                CampaignLimitsSchema,
                z.any().meta({ description: 'The messaging limits for the campaign.' }),
              )
              .exactOptional(),
            MessageConfiguration: z
              .intersection(
                MessageConfigurationSchema,
                z
                  .any()
                  .meta({ description: 'The message configuration settings for the campaign.' }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom name for the campaign.' }),
              )
              .exactOptional(),
            Schedule: z
              .intersection(
                ScheduleSchema,
                z.any().meta({ description: 'The schedule settings for the campaign.' }),
              )
              .exactOptional(),
            SegmentId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the segment to associate with the campaign.',
                  }),
              )
              .exactOptional(),
            SegmentVersion: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the segment to associate with the campaign.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateConfiguration: z
              .intersection(
                TemplateConfigurationSchema,
                z.any().meta({ description: 'The message template to use for the campaign.' }),
              )
              .exactOptional(),
            TreatmentDescription: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'A custom description of the default treatment for the campaign.',
                  }),
              )
              .exactOptional(),
            TreatmentName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
                  }),
              )
              .exactOptional(),
            Priority: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration and other settings for a campaign.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:template-name/email',
    describeRoute({
      operationId: 'GetEmailTemplate',
      description:
        'Retrieves the content and settings of a message template for messages that are sent through the email channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEmailTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/email',
    describeRoute({
      operationId: 'UpdateEmailTemplate',
      description:
        'Updates an existing message template for messages that are sent through the email channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEmailTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator(
      'query',
      z.object({
        'create-new-version': z.stringbool().exactOptional(),
        version: z.string().exactOptional(),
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
        EmailTemplateRequest: z
          .object({
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            HtmlPart: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            Subject: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The subject line, or title, to use in email messages that are based on the message template.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
            TextPart: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:template-name/email',
    describeRoute({
      operationId: 'CreateEmailTemplate',
      description:
        'Creates a message template for messages that are sent through the email channel.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateEmailTemplateResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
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
        EmailTemplateRequest: z
          .object({
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            HtmlPart: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            Subject: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The subject line, or title, to use in email messages that are based on the message template.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
            TextPart: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:template-name/email',
    describeRoute({
      operationId: 'DeleteEmailTemplate',
      description:
        'Deletes a message template for messages that were sent through the email channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEmailTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/apps/:application-id/jobs/export',
    describeRoute({
      operationId: 'GetExportJobs',
      description:
        'Retrieves information about the status and settings of all the export jobs for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetExportJobsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/jobs/export',
    describeRoute({
      operationId: 'CreateExportJob',
      description: 'Creates an export job for an application.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateExportJobResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        ExportJobRequest: z
          .object({
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
                  }),
              )
              .exactOptional(),
            S3UrlPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
                  }),
              )
              .exactOptional(),
            SegmentId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
                  }),
              )
              .exactOptional(),
            SegmentVersion: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the segment to export endpoint definitions from, if specified.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:application-id/jobs/import',
    describeRoute({
      operationId: 'GetImportJobs',
      description:
        'Retrieves information about the status and settings of all the import jobs for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetImportJobsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/jobs/import',
    describeRoute({
      operationId: 'CreateImportJob',
      description: 'Creates an import job for an application.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateImportJobResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        ImportJobRequest: z
          .object({
            DefineSegment: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
                  }),
              )
              .exactOptional(),
            ExternalId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
                  }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                FormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
                  }),
              )
              .exactOptional(),
            RegisterEndpoints: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
                  }),
              )
              .exactOptional(),
            S3Url: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
                  }),
              )
              .exactOptional(),
            SegmentId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
                  }),
              )
              .exactOptional(),
            SegmentName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:template-name/inapp',
    describeRoute({
      operationId: 'GetInAppTemplate',
      description:
        'Retrieves the content and settings of a message template for messages sent through the in-app channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetInAppTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/inapp',
    describeRoute({
      operationId: 'UpdateInAppTemplate',
      description:
        'Updates an existing message template for messages sent through the in-app message channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateInAppTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator(
      'query',
      z.object({
        'create-new-version': z.stringbool().exactOptional(),
        version: z.string().exactOptional(),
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
        InAppTemplateRequest: z
          .object({
            Content: z
              .intersection(
                ListOfInAppMessageContentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
                  }),
              )
              .exactOptional(),
            CustomConfig: z
              .intersection(
                MapOfStringSchema,
                z.any().meta({ description: 'Custom config to be sent to client.' }),
              )
              .exactOptional(),
            Layout: z
              .intersection(
                LayoutSchema,
                z.any().meta({ description: 'The layout of the message.' }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The description of the template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'InApp Template Request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:template-name/inapp',
    describeRoute({
      operationId: 'CreateInAppTemplate',
      description: 'Creates a new message template for messages using the in-app message channel.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateInAppTemplateResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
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
        InAppTemplateRequest: z
          .object({
            Content: z
              .intersection(
                ListOfInAppMessageContentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
                  }),
              )
              .exactOptional(),
            CustomConfig: z
              .intersection(
                MapOfStringSchema,
                z.any().meta({ description: 'Custom config to be sent to client.' }),
              )
              .exactOptional(),
            Layout: z
              .intersection(
                LayoutSchema,
                z.any().meta({ description: 'The layout of the message.' }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The description of the template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'InApp Template Request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:template-name/inapp',
    describeRoute({
      operationId: 'DeleteInAppTemplate',
      description: 'Deletes a message template for messages sent using the in-app message channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteInAppTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/apps/:application-id/journeys',
    describeRoute({
      operationId: 'ListJourneys',
      description:
        'Retrieves information about the status, configuration, and other settings for all the journeys that are associated with an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJourneysResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/journeys',
    describeRoute({
      operationId: 'CreateJourney',
      description: 'Creates a journey for an application.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateJourneyResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        WriteJourneyRequest: z
          .object({
            Activities: z
              .intersection(
                MapOfActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
                  }),
              )
              .exactOptional(),
            CreationDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The date, in ISO 8601 format, when the journey was created.',
                  }),
              )
              .exactOptional(),
            LastModifiedDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The date, in ISO 8601 format, when the journey was last modified.',
                  }),
              )
              .exactOptional(),
            Limits: z
              .intersection(
                JourneyLimitsSchema,
                z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
              )
              .exactOptional(),
            LocalTime: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
                  }),
              )
              .exactOptional(),
            QuietTime: z
              .intersection(
                QuietTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
                  }),
              )
              .exactOptional(),
            RefreshFrequency: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
                  }),
              )
              .exactOptional(),
            Schedule: z
              .intersection(
                JourneyScheduleSchema,
                z.any().meta({ description: 'The schedule settings for the journey.' }),
              )
              .exactOptional(),
            StartActivity: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
                  }),
              )
              .exactOptional(),
            StartCondition: z
              .intersection(
                StartConditionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The segment that defines which users are participants in the journey.',
                  }),
              )
              .exactOptional(),
            State: z
              .intersection(
                StateSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
                  }),
              )
              .exactOptional(),
            WaitForQuietTime: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
                  }),
              )
              .exactOptional(),
            RefreshOnSegmentUpdate: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether a journey should be refreshed on segment update.',
                  }),
              )
              .exactOptional(),
            JourneyChannelSettings: z
              .intersection(
                JourneyChannelSettingsSchema,
                z
                  .any()
                  .meta({ description: 'The channel-specific configurations for the journey.' }),
              )
              .exactOptional(),
            SendingSchedule: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
                  }),
              )
              .exactOptional(),
            OpenHours: z
              .intersection(
                OpenHoursSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                  }),
              )
              .exactOptional(),
            ClosedDays: z
              .intersection(
                ClosedDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration and other settings for a journey.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:template-name/push',
    describeRoute({
      operationId: 'GetPushTemplate',
      description:
        'Retrieves the content and settings of a message template for messages that are sent through a push notification channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPushTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/push',
    describeRoute({
      operationId: 'UpdatePushTemplate',
      description:
        'Updates an existing message template for messages that are sent through a push notification channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdatePushTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator(
      'query',
      z.object({
        'create-new-version': z.stringbool().exactOptional(),
        version: z.string().exactOptional(),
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
        PushNotificationTemplateRequest: z
          .object({
            ADM: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            APNS: z
              .intersection(
                APNSPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            Baidu: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            Default: z
              .intersection(
                DefaultPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default message template to use for push notification channels.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            GCM: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:template-name/push',
    describeRoute({
      operationId: 'CreatePushTemplate',
      description:
        'Creates a message template for messages that are sent through a push notification channel.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreatePushTemplateResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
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
        PushNotificationTemplateRequest: z
          .object({
            ADM: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            APNS: z
              .intersection(
                APNSPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            Baidu: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            Default: z
              .intersection(
                DefaultPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default message template to use for push notification channels.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            GCM: z
              .intersection(
                AndroidPushNotificationTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:template-name/push',
    describeRoute({
      operationId: 'DeletePushTemplate',
      description:
        'Deletes a message template for messages that were sent through a push notification channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeletePushTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/recommenders',
    describeRoute({
      operationId: 'GetRecommenderConfigurations',
      description:
        'Retrieves information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetRecommenderConfigurationsResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/recommenders',
    describeRoute({
      operationId: 'CreateRecommenderConfiguration',
      description: 'Creates an Amazon Pinpoint configuration for a recommender model.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateRecommenderConfigurationResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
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
        CreateRecommenderConfiguration: z
          .object({
            Attributes: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
                  }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
                  }),
              )
              .exactOptional(),
            RecommendationProviderIdType: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
                  }),
              )
              .exactOptional(),
            RecommendationProviderRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
                  }),
              )
              .exactOptional(),
            RecommendationProviderUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
                  }),
              )
              .exactOptional(),
            RecommendationTransformerUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
                  }),
              )
              .exactOptional(),
            RecommendationsDisplayName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
                  }),
              )
              .exactOptional(),
            RecommendationsPerMessage: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:application-id/segments',
    describeRoute({
      operationId: 'GetSegments',
      description:
        'Retrieves information about the configuration, dimension, and other settings for all the segments that are associated with an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/segments',
    describeRoute({
      operationId: 'CreateSegment',
      description:
        "Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application.",
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateSegmentResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        WriteSegmentRequest: z
          .object({
            Dimensions: z
              .intersection(
                SegmentDimensionsSchema,
                z
                  .any()
                  .meta({
                    description: 'The criteria that define the dimensions for the segment.',
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
              .exactOptional(),
            SegmentGroups: z
              .intersection(
                SegmentGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:template-name/sms',
    describeRoute({
      operationId: 'GetSmsTemplate',
      description:
        'Retrieves the content and settings of a message template for messages that are sent through the SMS channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSmsTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/sms',
    describeRoute({
      operationId: 'UpdateSmsTemplate',
      description:
        'Updates an existing message template for messages that are sent through the SMS channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateSmsTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator(
      'query',
      z.object({
        'create-new-version': z.stringbool().exactOptional(),
        version: z.string().exactOptional(),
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
        SMSTemplateRequest: z
          .object({
            Body: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message body to use in text messages that are based on the message template.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:template-name/sms',
    describeRoute({
      operationId: 'CreateSmsTemplate',
      description: 'Creates a message template for messages that are sent through the SMS channel.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateSmsTemplateResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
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
        SMSTemplateRequest: z
          .object({
            Body: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The message body to use in text messages that are based on the message template.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            RecommenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:template-name/sms',
    describeRoute({
      operationId: 'DeleteSmsTemplate',
      description:
        'Deletes a message template for messages that were sent through the SMS channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteSmsTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/voice',
    describeRoute({
      operationId: 'GetVoiceTemplate',
      description:
        'Retrieves the content and settings of a message template for messages that are sent through the voice channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVoiceTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/templates/:template-name/voice',
    describeRoute({
      operationId: 'UpdateVoiceTemplate',
      description:
        'Updates an existing message template for messages that are sent through the voice channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVoiceTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator(
      'query',
      z.object({
        'create-new-version': z.stringbool().exactOptional(),
        version: z.string().exactOptional(),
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
        VoiceTemplateRequest: z
          .object({
            Body: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The text of the script to use in messages that are based on the message template, in plain text format.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            LanguageCode: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
            VoiceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:template-name/voice',
    describeRoute({
      operationId: 'CreateVoiceTemplate',
      description:
        'Creates a message template for messages that are sent through the voice channel.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateVoiceTemplateResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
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
        VoiceTemplateRequest: z
          .object({
            Body: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The text of the script to use in messages that are based on the message template, in plain text format.',
                  }),
              )
              .exactOptional(),
            DefaultSubstitutions: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                  }),
              )
              .exactOptional(),
            LanguageCode: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateDescription: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the message template.' }),
              )
              .exactOptional(),
            VoiceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:template-name/voice',
    describeRoute({
      operationId: 'DeleteVoiceTemplate',
      description:
        'Deletes a message template for messages that were sent through the voice channel.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteVoiceTemplateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string() })),
    validator('query', z.object({ version: z.string().exactOptional() })),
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
    '/v1/apps/:application-id/channels/adm',
    describeRoute({
      operationId: 'GetAdmChannel',
      description:
        'Retrieves information about the status and settings of the ADM channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAdmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/adm',
    describeRoute({
      operationId: 'UpdateAdmChannel',
      description:
        'Enables the ADM channel for an application or updates the status and settings of the ADM channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAdmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        ADMChannelRequest: z
          .object({
            ClientId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Client ID that you received from Amazon to send messages by using ADM.',
                  }),
              )
              .exactOptional(),
            ClientSecret: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Client Secret that you received from Amazon to send messages by using ADM.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to enable the ADM channel for the application.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/adm',
    describeRoute({
      operationId: 'DeleteAdmChannel',
      description:
        'Disables the ADM channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteAdmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns',
    describeRoute({
      operationId: 'GetApnsChannel',
      description:
        'Retrieves information about the status and settings of the APNs channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApnsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns',
    describeRoute({
      operationId: 'UpdateApnsChannel',
      description:
        'Enables the APNs channel for an application or updates the status and settings of the APNs channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateApnsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        APNSChannelRequest: z
          .object({
            BundleId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            Certificate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
                  }),
              )
              .exactOptional(),
            DefaultAuthenticationMethod: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the APNs channel for the application.',
                  }),
              )
              .exactOptional(),
            PrivateKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
                  }),
              )
              .exactOptional(),
            TeamId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            TokenKey: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
              )
              .exactOptional(),
            TokenKeyId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/apns',
    describeRoute({
      operationId: 'DeleteApnsChannel',
      description:
        'Disables the APNs channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteApnsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_sandbox',
    describeRoute({
      operationId: 'GetApnsSandboxChannel',
      description:
        'Retrieves information about the status and settings of the APNs sandbox channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetApnsSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_sandbox',
    describeRoute({
      operationId: 'UpdateApnsSandboxChannel',
      description:
        'Enables the APNs sandbox channel for an application or updates the status and settings of the APNs sandbox channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateApnsSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        APNSSandboxChannelRequest: z
          .object({
            BundleId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            Certificate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
                  }),
              )
              .exactOptional(),
            DefaultAuthenticationMethod: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the APNs sandbox channel for the application.',
                  }),
              )
              .exactOptional(),
            PrivateKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
                  }),
              )
              .exactOptional(),
            TeamId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            TokenKey: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
              )
              .exactOptional(),
            TokenKeyId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_sandbox',
    describeRoute({
      operationId: 'DeleteApnsSandboxChannel',
      description:
        'Disables the APNs sandbox channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteApnsSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_voip',
    describeRoute({
      operationId: 'GetApnsVoipChannel',
      description:
        'Retrieves information about the status and settings of the APNs VoIP channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApnsVoipChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_voip',
    describeRoute({
      operationId: 'UpdateApnsVoipChannel',
      description:
        'Enables the APNs VoIP channel for an application or updates the status and settings of the APNs VoIP channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateApnsVoipChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        APNSVoipChannelRequest: z
          .object({
            BundleId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            Certificate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
                  }),
              )
              .exactOptional(),
            DefaultAuthenticationMethod: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the APNs VoIP channel for the application.',
                  }),
              )
              .exactOptional(),
            PrivateKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
                  }),
              )
              .exactOptional(),
            TeamId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            TokenKey: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
              )
              .exactOptional(),
            TokenKeyId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_voip',
    describeRoute({
      operationId: 'DeleteApnsVoipChannel',
      description:
        'Disables the APNs VoIP channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteApnsVoipChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    describeRoute({
      operationId: 'GetApnsVoipSandboxChannel',
      description:
        'Retrieves information about the status and settings of the APNs VoIP sandbox channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetApnsVoipSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    describeRoute({
      operationId: 'UpdateApnsVoipSandboxChannel',
      description:
        'Enables the APNs VoIP sandbox channel for an application or updates the status and settings of the APNs VoIP sandbox channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateApnsVoipSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        APNSVoipSandboxChannelRequest: z
          .object({
            BundleId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            Certificate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
                  }),
              )
              .exactOptional(),
            DefaultAuthenticationMethod: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
                  }),
              )
              .exactOptional(),
            PrivateKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
                  }),
              )
              .exactOptional(),
            TeamId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                  }),
              )
              .exactOptional(),
            TokenKey: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The authentication key to use for APNs tokens.' }),
              )
              .exactOptional(),
            TokenKeyId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    describeRoute({
      operationId: 'DeleteApnsVoipSandboxChannel',
      description:
        'Disables the APNs VoIP sandbox channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteApnsVoipSandboxChannelResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id',
    describeRoute({
      operationId: 'GetApp',
      description: 'Retrieves information about an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAppResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id',
    describeRoute({
      operationId: 'DeleteApp',
      description: 'Deletes an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteAppResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/baidu',
    describeRoute({
      operationId: 'GetBaiduChannel',
      description:
        'Retrieves information about the status and settings of the Baidu channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBaiduChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/baidu',
    describeRoute({
      operationId: 'UpdateBaiduChannel',
      description:
        'Enables the Baidu channel for an application or updates the status and settings of the Baidu channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBaiduChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        BaiduChannelRequest: z
          .object({
            ApiKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the Baidu channel for the application.',
                  }),
              )
              .exactOptional(),
            SecretKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/baidu',
    describeRoute({
      operationId: 'DeleteBaiduChannel',
      description:
        'Disables the Baidu channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBaiduChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/campaigns/:campaign-id',
    describeRoute({
      operationId: 'GetCampaign',
      description:
        'Retrieves information about the status, configuration, and other settings for a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCampaignResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'campaign-id': z.string() })),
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
    '/v1/apps/:application-id/campaigns/:campaign-id',
    describeRoute({
      operationId: 'UpdateCampaign',
      description: 'Updates the configuration and other settings for a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateCampaignResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'campaign-id': z.string() })),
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
        WriteCampaignRequest: z
          .object({
            AdditionalTreatments: z
              .intersection(
                ListOfWriteTreatmentResourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
                  }),
              )
              .exactOptional(),
            CustomDeliveryConfiguration: z
              .intersection(
                CustomDeliveryConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
                  }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom description of the campaign.' }),
              )
              .exactOptional(),
            HoldoutPercent: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
                  }),
              )
              .exactOptional(),
            Hook: z
              .intersection(
                CampaignHookSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
                  }),
              )
              .exactOptional(),
            IsPaused: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
                  }),
              )
              .exactOptional(),
            Limits: z
              .intersection(
                CampaignLimitsSchema,
                z.any().meta({ description: 'The messaging limits for the campaign.' }),
              )
              .exactOptional(),
            MessageConfiguration: z
              .intersection(
                MessageConfigurationSchema,
                z
                  .any()
                  .meta({ description: 'The message configuration settings for the campaign.' }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A custom name for the campaign.' }),
              )
              .exactOptional(),
            Schedule: z
              .intersection(
                ScheduleSchema,
                z.any().meta({ description: 'The schedule settings for the campaign.' }),
              )
              .exactOptional(),
            SegmentId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the segment to associate with the campaign.',
                  }),
              )
              .exactOptional(),
            SegmentVersion: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the segment to associate with the campaign.',
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
            TemplateConfiguration: z
              .intersection(
                TemplateConfigurationSchema,
                z.any().meta({ description: 'The message template to use for the campaign.' }),
              )
              .exactOptional(),
            TreatmentDescription: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'A custom description of the default treatment for the campaign.',
                  }),
              )
              .exactOptional(),
            TreatmentName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
                  }),
              )
              .exactOptional(),
            Priority: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration and other settings for a campaign.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/campaigns/:campaign-id',
    describeRoute({
      operationId: 'DeleteCampaign',
      description: 'Deletes a campaign from an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteCampaignResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'campaign-id': z.string() })),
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
    '/v1/apps/:application-id/channels/email',
    describeRoute({
      operationId: 'GetEmailChannel',
      description:
        'Retrieves information about the status and settings of the email channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEmailChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/email',
    describeRoute({
      operationId: 'UpdateEmailChannel',
      description:
        'Enables the email channel for an application or updates the status and settings of the email channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEmailChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        EmailChannelRequest: z
          .object({
            ConfigurationSet: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the email channel for the application.',
                  }),
              )
              .exactOptional(),
            FromAddress: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
                  }),
              )
              .exactOptional(),
            Identity: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the email channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/email',
    describeRoute({
      operationId: 'DeleteEmailChannel',
      description:
        'Disables the email channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEmailChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    describeRoute({
      operationId: 'GetEndpoint',
      description:
        'Retrieves information about the settings and attributes of a specific endpoint for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEndpointResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'endpoint-id': z.string() })),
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
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    describeRoute({
      operationId: 'UpdateEndpoint',
      description:
        'Creates a new endpoint for an application or updates the settings and attributes of an existing endpoint for an application. You can also use this operation to define custom attributes for an endpoint. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEndpointResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'endpoint-id': z.string() })),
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
        EndpointRequest: z
          .object({
            Address: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
                  }),
              )
              .exactOptional(),
            Attributes: z
              .intersection(
                MapOfListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
                  }),
              )
              .exactOptional(),
            ChannelType: z
              .intersection(
                ChannelTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The channel to use when sending messages or push notifications to the endpoint.',
                  }),
              )
              .exactOptional(),
            Demographic: z
              .intersection(
                EndpointDemographicSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The demographic information for the endpoint, such as the time zone and platform.',
                  }),
              )
              .exactOptional(),
            EffectiveDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The date and time, in ISO 8601 format, when the endpoint is updated.',
                  }),
              )
              .exactOptional(),
            EndpointStatus: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
                  }),
              )
              .exactOptional(),
            Location: z
              .intersection(
                EndpointLocationSchema,
                z.any().meta({ description: 'The geographic information for the endpoint.' }),
              )
              .exactOptional(),
            Metrics: z
              .intersection(
                MapOfDoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
                  }),
              )
              .exactOptional(),
            OptOut: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
                  }),
              )
              .exactOptional(),
            RequestId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the most recent request to update the endpoint.',
                  }),
              )
              .exactOptional(),
            User: z
              .intersection(
                EndpointUserSchema,
                z
                  .any()
                  .meta({
                    description:
                      "One or more custom attributes that describe the user who's associated with the endpoint.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the channel type and other settings for an endpoint.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    describeRoute({
      operationId: 'DeleteEndpoint',
      description: 'Deletes an endpoint from an application.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEndpointResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'endpoint-id': z.string() })),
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
    '/v1/apps/:application-id/eventstream',
    describeRoute({
      operationId: 'GetEventStream',
      description: 'Retrieves information about the event stream settings for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEventStreamResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/eventstream',
    describeRoute({
      operationId: 'PutEventStream',
      description:
        'Creates a new event stream for an application or updates the settings of an existing event stream for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutEventStreamResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        WriteEventStream: z
          .object({
            DestinationStreamArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/eventstream',
    describeRoute({
      operationId: 'DeleteEventStream',
      description: 'Deletes the event stream for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEventStreamResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/gcm',
    describeRoute({
      operationId: 'GetGcmChannel',
      description:
        'Retrieves information about the status and settings of the GCM channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetGcmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/gcm',
    describeRoute({
      operationId: 'UpdateGcmChannel',
      description:
        'Enables the GCM channel for an application or updates the status and settings of the GCM channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateGcmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        GCMChannelRequest: z
          .object({
            ApiKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to enable the GCM channel for the application.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/gcm',
    describeRoute({
      operationId: 'DeleteGcmChannel',
      description:
        'Disables the GCM channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteGcmChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/journeys/:journey-id',
    describeRoute({
      operationId: 'GetJourney',
      description:
        'Retrieves information about the status, configuration, and other settings for a journey.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetJourneyResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'journey-id': z.string() })),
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
    '/v1/apps/:application-id/journeys/:journey-id',
    describeRoute({
      operationId: 'UpdateJourney',
      description: 'Updates the configuration and other settings for a journey.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateJourneyResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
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
    validator('param', z.object({ 'application-id': z.string(), 'journey-id': z.string() })),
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
        WriteJourneyRequest: z
          .object({
            Activities: z
              .intersection(
                MapOfActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
                  }),
              )
              .exactOptional(),
            CreationDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The date, in ISO 8601 format, when the journey was created.',
                  }),
              )
              .exactOptional(),
            LastModifiedDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The date, in ISO 8601 format, when the journey was last modified.',
                  }),
              )
              .exactOptional(),
            Limits: z
              .intersection(
                JourneyLimitsSchema,
                z.any().meta({ description: 'The messaging and entry limits for the journey.' }),
              )
              .exactOptional(),
            LocalTime: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
                  }),
              )
              .exactOptional(),
            QuietTime: z
              .intersection(
                QuietTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
                  }),
              )
              .exactOptional(),
            RefreshFrequency: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
                  }),
              )
              .exactOptional(),
            Schedule: z
              .intersection(
                JourneyScheduleSchema,
                z.any().meta({ description: 'The schedule settings for the journey.' }),
              )
              .exactOptional(),
            StartActivity: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
                  }),
              )
              .exactOptional(),
            StartCondition: z
              .intersection(
                StartConditionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The segment that defines which users are participants in the journey.',
                  }),
              )
              .exactOptional(),
            State: z
              .intersection(
                StateSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
                  }),
              )
              .exactOptional(),
            WaitForQuietTime: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
                  }),
              )
              .exactOptional(),
            RefreshOnSegmentUpdate: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether a journey should be refreshed on segment update.',
                  }),
              )
              .exactOptional(),
            JourneyChannelSettings: z
              .intersection(
                JourneyChannelSettingsSchema,
                z
                  .any()
                  .meta({ description: 'The channel-specific configurations for the journey.' }),
              )
              .exactOptional(),
            SendingSchedule: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
                  }),
              )
              .exactOptional(),
            OpenHours: z
              .intersection(
                OpenHoursSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                  }),
              )
              .exactOptional(),
            ClosedDays: z
              .intersection(
                ClosedDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration and other settings for a journey.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/journeys/:journey-id',
    describeRoute({
      operationId: 'DeleteJourney',
      description: 'Deletes a journey from an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteJourneyResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'journey-id': z.string() })),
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
    '/v1/recommenders/:recommender-id',
    describeRoute({
      operationId: 'GetRecommenderConfiguration',
      description:
        'Retrieves information about an Amazon Pinpoint configuration for a recommender model.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetRecommenderConfigurationResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'recommender-id': z.string() })),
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
    '/v1/recommenders/:recommender-id',
    describeRoute({
      operationId: 'UpdateRecommenderConfiguration',
      description: 'Updates an Amazon Pinpoint configuration for a recommender model.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateRecommenderConfigurationResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'recommender-id': z.string() })),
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
        UpdateRecommenderConfiguration: z
          .object({
            Attributes: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
                  }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
                  }),
              )
              .exactOptional(),
            RecommendationProviderIdType: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
                  }),
              )
              .exactOptional(),
            RecommendationProviderRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
                  }),
              )
              .exactOptional(),
            RecommendationProviderUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
                  }),
              )
              .exactOptional(),
            RecommendationTransformerUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
                  }),
              )
              .exactOptional(),
            RecommendationsDisplayName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
                  }),
              )
              .exactOptional(),
            RecommendationsPerMessage: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/recommenders/:recommender-id',
    describeRoute({
      operationId: 'DeleteRecommenderConfiguration',
      description: 'Deletes an Amazon Pinpoint configuration for a recommender model.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteRecommenderConfigurationResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'recommender-id': z.string() })),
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
    '/v1/apps/:application-id/segments/:segment-id',
    describeRoute({
      operationId: 'GetSegment',
      description:
        "Retrieves information about the configuration, dimension, and other settings for a specific segment that's associated with an application.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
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
    '/v1/apps/:application-id/segments/:segment-id',
    describeRoute({
      operationId: 'UpdateSegment',
      description:
        "Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateSegmentResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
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
        WriteSegmentRequest: z
          .object({
            Dimensions: z
              .intersection(
                SegmentDimensionsSchema,
                z
                  .any()
                  .meta({
                    description: 'The criteria that define the dimensions for the segment.',
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(StringSchema, z.any().meta({ description: 'The name of the segment.' }))
              .exactOptional(),
            SegmentGroups: z
              .intersection(
                SegmentGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
                  }),
              )
              .exactOptional(),
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/segments/:segment-id',
    describeRoute({
      operationId: 'DeleteSegment',
      description: 'Deletes a segment from an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteSegmentResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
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
    '/v1/apps/:application-id/channels/sms',
    describeRoute({
      operationId: 'GetSmsChannel',
      description:
        'Retrieves information about the status and settings of the SMS channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSmsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/sms',
    describeRoute({
      operationId: 'UpdateSmsChannel',
      description:
        'Enables the SMS channel for an application or updates the status and settings of the SMS channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateSmsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        SMSChannelRequest: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to enable the SMS channel for the application.',
                  }),
              )
              .exactOptional(),
            SenderId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
                  }),
              )
              .exactOptional(),
            ShortCode: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The registered short code that you want to use when you send messages through the SMS channel.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the status and settings of the SMS channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/sms',
    describeRoute({
      operationId: 'DeleteSmsChannel',
      description:
        'Disables the SMS channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteSmsChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/users/:user-id',
    describeRoute({
      operationId: 'GetUserEndpoints',
      description:
        'Retrieves information about all the endpoints that are associated with a specific user ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetUserEndpointsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'user-id': z.string() })),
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
    '/v1/apps/:application-id/users/:user-id',
    describeRoute({
      operationId: 'DeleteUserEndpoints',
      description: 'Deletes all the endpoints that are associated with a specific user ID.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteUserEndpointsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'user-id': z.string() })),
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
    '/v1/apps/:application-id/channels/voice',
    describeRoute({
      operationId: 'GetVoiceChannel',
      description:
        'Retrieves information about the status and settings of the voice channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVoiceChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/channels/voice',
    describeRoute({
      operationId: 'UpdateVoiceChannel',
      description:
        'Enables the voice channel for an application or updates the status and settings of the voice channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVoiceChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        VoiceChannelRequest: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable the voice channel for the application.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the status and settings of the voice channel for an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:application-id/channels/voice',
    describeRoute({
      operationId: 'DeleteVoiceChannel',
      description:
        'Disables the voice channel for an application and deletes any existing settings for the channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteVoiceChannelResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/kpis/daterange/:kpi-name',
    describeRoute({
      operationId: 'GetApplicationDateRangeKpi',
      description:
        'Retrieves (queries) pre-aggregated data for a standard metric that applies to an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetApplicationDateRangeKpiResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'kpi-name': z.string() })),
    validator(
      'query',
      z.object({
        'end-time': z.iso.datetime({ offset: true }).exactOptional(),
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
        'start-time': z.iso.datetime({ offset: true }).exactOptional(),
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
    '/v1/apps/:application-id/settings',
    describeRoute({
      operationId: 'GetApplicationSettings',
      description: 'Retrieves information about the settings for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetApplicationSettingsResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/settings',
    describeRoute({
      operationId: 'UpdateApplicationSettings',
      description: 'Updates the settings for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateApplicationSettingsResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        WriteApplicationSettingsRequest: z
          .object({
            CampaignHook: z
              .intersection(
                CampaignHookSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
                  }),
              )
              .exactOptional(),
            CloudWatchMetricsEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
                  }),
              )
              .exactOptional(),
            EventTaggingEnabled: BooleanSchema.exactOptional(),
            Limits: z
              .intersection(
                CampaignLimitsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
                  }),
              )
              .exactOptional(),
            QuietTime: z
              .intersection(
                QuietTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the default settings for an application.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id/activities',
    describeRoute({
      operationId: 'GetCampaignActivities',
      description: 'Retrieves information about all the activities for a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetCampaignActivitiesResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'campaign-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/campaigns/:campaign-id/kpis/daterange/:kpi-name',
    describeRoute({
      operationId: 'GetCampaignDateRangeKpi',
      description:
        'Retrieves (queries) pre-aggregated data for a standard metric that applies to a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetCampaignDateRangeKpiResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ 'application-id': z.string(), 'campaign-id': z.string(), 'kpi-name': z.string() }),
    ),
    validator(
      'query',
      z.object({
        'end-time': z.iso.datetime({ offset: true }).exactOptional(),
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
        'start-time': z.iso.datetime({ offset: true }).exactOptional(),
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
    '/v1/apps/:application-id/campaigns/:campaign-id/versions/:version',
    describeRoute({
      operationId: 'GetCampaignVersion',
      description:
        'Retrieves information about the status, configuration, and other settings for a specific version of a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCampaignVersionResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ 'application-id': z.string(), 'campaign-id': z.string(), version: z.string() }),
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
    '/v1/apps/:application-id/campaigns/:campaign-id/versions',
    describeRoute({
      operationId: 'GetCampaignVersions',
      description:
        'Retrieves information about the status, configuration, and other settings for all versions of a campaign.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCampaignVersionsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'campaign-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/channels',
    describeRoute({
      operationId: 'GetChannels',
      description:
        'Retrieves information about the history and status of each channel for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetChannelsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
    '/v1/apps/:application-id/jobs/export/:job-id',
    describeRoute({
      operationId: 'GetExportJob',
      description:
        'Retrieves information about the status and settings of a specific export job for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetExportJobResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'job-id': z.string() })),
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
    '/v1/apps/:application-id/jobs/import/:job-id',
    describeRoute({
      operationId: 'GetImportJob',
      description:
        'Retrieves information about the status and settings of a specific import job for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetImportJobResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'job-id': z.string() })),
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
    '/v1/apps/:application-id/endpoints/:endpoint-id/inappmessages',
    describeRoute({
      operationId: 'GetInAppMessages',
      description: 'Retrieves the in-app messages targeted for the provided endpoint ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetInAppMessagesResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'endpoint-id': z.string() })),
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
    '/v1/apps/:application-id/journeys/:journey-id/kpis/daterange/:kpi-name',
    describeRoute({
      operationId: 'GetJourneyDateRangeKpi',
      description:
        'Retrieves (queries) pre-aggregated data for a standard engagement metric that applies to a journey.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetJourneyDateRangeKpiResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ 'application-id': z.string(), 'journey-id': z.string(), 'kpi-name': z.string() }),
    ),
    validator(
      'query',
      z.object({
        'end-time': z.iso.datetime({ offset: true }).exactOptional(),
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
        'start-time': z.iso.datetime({ offset: true }).exactOptional(),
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
    '/v1/apps/:application-id/journeys/:journey-id/activities/:journey-activity-id/execution-metrics',
    describeRoute({
      operationId: 'GetJourneyExecutionActivityMetrics',
      description:
        'Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey activity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetJourneyExecutionActivityMetricsResponseSchema),
            },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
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
        'application-id': z.string(),
        'journey-activity-id': z.string(),
        'journey-id': z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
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
    '/v1/apps/:application-id/journeys/:journey-id/execution-metrics',
    describeRoute({
      operationId: 'GetJourneyExecutionMetrics',
      description:
        'Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetJourneyExecutionMetricsResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'journey-id': z.string() })),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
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
    '/v1/apps/:application-id/segments/:segment-id/jobs/export',
    describeRoute({
      operationId: 'GetSegmentExportJobs',
      description:
        'Retrieves information about the status and settings of the export jobs for a segment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentExportJobsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/segments/:segment-id/jobs/import',
    describeRoute({
      operationId: 'GetSegmentImportJobs',
      description:
        'Retrieves information about the status and settings of the import jobs for a segment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentImportJobsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/apps/:application-id/segments/:segment-id/versions/:version',
    describeRoute({
      operationId: 'GetSegmentVersion',
      description:
        "Retrieves information about the configuration, dimension, and other settings for a specific version of a segment that's associated with an application.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentVersionResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ 'application-id': z.string(), 'segment-id': z.string(), version: z.string() }),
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
    '/v1/apps/:application-id/segments/:segment-id/versions',
    describeRoute({
      operationId: 'GetSegmentVersions',
      description:
        "Retrieves information about the configuration, dimension, and other settings for all the versions of a specific segment that's associated with an application.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSegmentVersionsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'segment-id': z.string() })),
    validator(
      'query',
      z.object({ 'page-size': z.string().exactOptional(), token: z.string().exactOptional() }),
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
    '/v1/tags/:resource-arn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description:
        'Retrieves all the tags (keys and values) that are associated with an application, campaign, message template, or segment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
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
    '/v1/tags/:resource-arn',
    describeRoute({
      operationId: 'TagResource',
      description:
        'Adds one or more tags (keys and values) to an application, campaign, message template, or segment.',
      responses: { '204': { description: 'Success' } },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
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
        TagsModel: z
          .object({
            tags: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:template-name/:template-type/versions',
    describeRoute({
      operationId: 'ListTemplateVersions',
      description: 'Retrieves information about all the versions of a specific message template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTemplateVersionsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string(), 'template-type': z.string() })),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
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
    '/v1/templates',
    describeRoute({
      operationId: 'ListTemplates',
      description:
        'Retrieves information about all the message templates that are associated with your Amazon Pinpoint account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTemplatesResponseSchema) } },
        },
        '480': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'page-size': z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        'template-type': z.string().exactOptional(),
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
    '/v1/phone/number/validate',
    describeRoute({
      operationId: 'PhoneNumberValidate',
      description: 'Retrieves information about a phone number.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PhoneNumberValidateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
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
        NumberValidateRequest: z
          .object({
            IsoCountryCode: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
                  }),
              )
              .exactOptional(),
            PhoneNumber: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies a phone number to validate and retrieve information about.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/:application-id/events',
    describeRoute({
      operationId: 'PutEvents',
      description:
        'Creates a new event to record for endpoints, or creates or updates endpoint data that existing events are associated with.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutEventsResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        EventsRequest: z
          .object({
            BatchItem: z
              .intersection(
                MapOfEventsBatchSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies a batch of events to process.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/apps/:application-id/attributes/:attribute-type',
    describeRoute({
      operationId: 'RemoveAttributes',
      description:
        'Removes one or more attributes, of the same attribute type, from all the endpoints that are associated with an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RemoveAttributesResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'attribute-type': z.string() })),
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
        UpdateAttributesRequest: z
          .object({
            Blacklist: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/:application-id/messages',
    describeRoute({
      operationId: 'SendMessages',
      description: 'Creates and sends a direct message.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendMessagesResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        MessageRequest: z
          .object({
            Addresses: z
              .intersection(
                MapOfAddressConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
                  }),
              )
              .exactOptional(),
            Context: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
                  }),
              )
              .exactOptional(),
            Endpoints: z
              .intersection(
                MapOfEndpointSendConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
                  }),
              )
              .exactOptional(),
            MessageConfiguration: z
              .intersection(
                DirectMessageConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The settings and content for the default message and any default messages that you defined for specific channels.',
                  }),
              )
              .exactOptional(),
            TemplateConfiguration: z
              .intersection(
                TemplateConfigurationSchema,
                z.any().meta({ description: 'The message template to use for the message.' }),
              )
              .exactOptional(),
            TraceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for tracing the message. This identifier is visible to message recipients.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration and other settings for a message.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/:application-id/otp',
    describeRoute({
      operationId: 'SendOTPMessage',
      description: 'Send an OTP message',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendOTPMessageResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        SendOTPMessageRequestParameters: z
          .object({
            AllowedAttempts: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The attempts allowed to validate an OTP.' }),
              )
              .exactOptional(),
            BrandName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
                  }),
              )
              .exactOptional(),
            Channel: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'Channel type for the OTP message. Supported values: [SMS].',
                  }),
              )
              .exactOptional(),
            CodeLength: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of characters in the generated OTP.' }),
              )
              .exactOptional(),
            DestinationIdentity: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The destination identity to send OTP to.' }),
              )
              .exactOptional(),
            EntityId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A unique Entity ID received from DLT after entity registration is approved.',
                  }),
              )
              .exactOptional(),
            Language: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The language to be used for the outgoing message body containing the OTP.',
                  }),
              )
              .exactOptional(),
            OriginationIdentity: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The origination identity used to send OTP from.' }),
              )
              .exactOptional(),
            ReferenceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Developer-specified reference identifier. Required to match during OTP verification.',
                  }),
              )
              .exactOptional(),
            TemplateId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A unique Template ID received from DLT after entity registration is approved.',
                  }),
              )
              .exactOptional(),
            ValidityPeriod: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({ description: 'The time in minutes before the OTP is no longer valid.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Send OTP message request parameters.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/:application-id/users-messages',
    describeRoute({
      operationId: 'SendUsersMessages',
      description: 'Creates and sends a message to a list of users.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendUsersMessagesResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        SendUsersMessageRequest: z
          .object({
            Context: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
                  }),
              )
              .exactOptional(),
            MessageConfiguration: z
              .intersection(
                DirectMessageConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The settings and content for the default message and any default messages that you defined for specific channels.',
                  }),
              )
              .exactOptional(),
            TemplateConfiguration: z
              .intersection(
                TemplateConfigurationSchema,
                z.any().meta({ description: 'The message template to use for the message.' }),
              )
              .exactOptional(),
            TraceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The unique identifier for tracing the message. This identifier is visible to message recipients.',
                  }),
              )
              .exactOptional(),
            Users: z
              .intersection(
                MapOfEndpointSendConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description:
        'Removes one or more tags (keys and values) from an application, campaign, message template, or segment.',
      responses: { '204': { description: 'Success' } },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
    validator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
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
    '/v1/apps/:application-id/endpoints',
    describeRoute({
      operationId: 'UpdateEndpointsBatch',
      description:
        'Creates a new batch of endpoints for an application or updates the settings and attributes of a batch of existing endpoints for an application. You can also use this operation to define custom attributes for a batch of endpoints. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEndpointsBatchResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        EndpointBatchRequest: z
          .object({
            Item: z
              .intersection(
                ListOfEndpointBatchItemSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/apps/:application-id/journeys/:journey-id/state',
    describeRoute({
      operationId: 'UpdateJourneyState',
      description: 'Cancels (stops) an active journey.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateJourneyStateResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string(), 'journey-id': z.string() })),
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
        JourneyStateRequest: z
          .object({
            State: z
              .intersection(
                StateSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Changes the status of a journey.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/templates/:template-name/:template-type/active-version',
    describeRoute({
      operationId: 'UpdateTemplateActiveVersion',
      description:
        'Changes the status of a specific version of a message template to <i>active</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateTemplateActiveVersionResponseSchema) },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'template-name': z.string(), 'template-type': z.string() })),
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
        TemplateActiveVersionRequest: z
          .object({
            Version: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies which version of a message template to use as the active version of the template.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/:application-id/verify-otp',
    describeRoute({
      operationId: 'VerifyOTPMessage',
      description: 'Verify an OTP',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(VerifyOTPMessageResponseSchema) } },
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
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'MethodNotAllowedException',
          content: { 'application/json': { schema: resolver(MethodNotAllowedExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'application-id': z.string() })),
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
        VerifyOTPMessageRequestParameters: z
          .object({
            DestinationIdentity: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The destination identity to send OTP to.' }),
              )
              .exactOptional(),
            Otp: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The OTP the end user provided for verification.' }),
              )
              .exactOptional(),
            ReferenceId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The reference identifier provided when the OTP was previously sent.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Verify OTP message request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
