import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateCertificateResponseSchema,
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConflictExceptionSchema,
  CancelJobResponseSchema,
  CreateJobResponseSchema,
  AccelerationModeSchema,
  HopDestinationSchema,
  IntegerMinNegative1000Max1000Schema,
  AvailBlankingSchema,
  EsamSettingsSchema,
  ExtendedDataServicesSchema,
  ListOfInputSchema,
  KantarWatermarkSettingsSchema,
  MotionImageInserterSchema,
  NielsenConfigurationSchema,
  NielsenNonLinearWatermarkSettingsSchema,
  ListOfOutputGroupSchema,
  TimecodeConfigSchema,
  TimedMetadataInsertionSchema,
  StringSchema,
  CreateJobTemplateResponseSchema,
  ListOfInputTemplateSchema,
  CreatePresetResponseSchema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionPresetSchema,
  ContainerSettingsSchema,
  VideoDescriptionSchema,
  CreateQueueResponseSchema,
  CommitmentSchema,
  RenewalTypeSchema,
  IntegerSchema,
  DeleteJobTemplateResponseSchema,
  DeletePolicyResponseSchema,
  DeletePresetResponseSchema,
  DeleteQueueResponseSchema,
  DescribeEndpointsResponseSchema,
  DisassociateCertificateResponseSchema,
  GetJobResponseSchema,
  GetJobTemplateResponseSchema,
  GetPolicyResponseSchema,
  GetPresetResponseSchema,
  GetQueueResponseSchema,
  ListJobTemplatesResponseSchema,
  ListJobsResponseSchema,
  ListPresetsResponseSchema,
  ListQueuesResponseSchema,
  ListTagsForResourceResponseSchema,
  PutPolicyResponseSchema,
  InputPolicySchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UpdateJobTemplateResponseSchema,
  UpdatePresetResponseSchema,
  UpdateQueueResponseSchema,
} from '../components'

export const _20170829Handler = new Hono()
  .post(
    '/2017-08-29/certificates',
    describeRoute({
      operationId: 'AssociateCertificate',
      description:
        'Associates an AWS Certificate Manager (ACM) Amazon Resource Name (ARN) with AWS Elemental MediaConvert.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AssociateCertificateResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        arn: z
          .string()
          .meta({
            description:
              'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/jobs/:id',
    describeRoute({
      operationId: 'GetJob',
      description: 'Retrieve the JSON for a specific completed transcoding job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetJobResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
    '/2017-08-29/jobs/:id',
    describeRoute({
      operationId: 'CancelJob',
      description:
        "Permanently cancel a job. Once you have canceled a job, you can't start it again.",
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CancelJobResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
    '/2017-08-29/jobs',
    describeRoute({
      operationId: 'ListJobs',
      description:
        'Retrieve a JSON array of up to twenty of your most recently created jobs. This array includes in-process, completed, and errored jobs. This will return the jobs themselves, not just a list of the jobs. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJobsResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
          })
          .exactOptional(),
        queue: z.string().exactOptional(),
        status: z
          .enum(['SUBMITTED', 'PROGRESSING', 'COMPLETE', 'CANCELED', 'ERROR'])
          .meta({
            description:
              "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
          })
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
    '/2017-08-29/jobs',
    describeRoute({
      operationId: 'CreateJob',
      description:
        'Create a new transcoding job. For information about jobs and job settings, see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateJobResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        accelerationSettings: z
          .object({
            Mode: z
              .intersection(
                AccelerationModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the conditions when the service will run your job with accelerated transcoding.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
          })
          .exactOptional(),
        billingTagsSource: z
          .enum(['QUEUE', 'PRESET', 'JOB_TEMPLATE', 'JOB'])
          .meta({
            description:
              'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
          })
          .exactOptional(),
        hopDestinations: z
          .array(HopDestinationSchema)
          .meta({
            description:
              'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
          })
          .exactOptional(),
        jobTemplate: z
          .string()
          .meta({
            description:
              'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
          })
          .exactOptional(),
        priority: z
          .int()
          .min(-50)
          .max(50)
          .meta({
            description:
              "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({
            description:
              "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
          }),
        settings: z
          .object({
            AdAvailOffset: z
              .intersection(
                IntegerMinNegative1000Max1000Schema,
                z
                  .any()
                  .meta({
                    description:
                      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
                  }),
              )
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
                  }),
              )
              .exactOptional(),
            Esam: z
              .intersection(
                EsamSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
                  }),
              )
              .exactOptional(),
            ExtendedDataServices: z
              .intersection(
                ExtendedDataServicesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
                  }),
              )
              .exactOptional(),
            Inputs: z
              .intersection(
                ListOfInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use Inputs (inputs) to define source file used in the transcode job. There can be multiple inputs add in a job. These inputs will be concantenated together to create the output.',
                  }),
              )
              .exactOptional(),
            KantarWatermark: z
              .intersection(
                KantarWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
                  }),
              )
              .exactOptional(),
            MotionImageInserter: z
              .intersection(
                MotionImageInserterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
                  }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
                  }),
              )
              .exactOptional(),
            NielsenNonLinearWatermark: z
              .intersection(
                NielsenNonLinearWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
                  }),
              )
              .exactOptional(),
            OutputGroups: z
              .intersection(
                ListOfOutputGroupSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
                  }),
              )
              .exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
                  }),
              )
              .exactOptional(),
            TimedMetadataInsertion: z
              .intersection(
                TimedMetadataInsertionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'JobSettings contains all the transcode settings for a job.' }),
        simulateReservedQueue: z
          .enum(['DISABLED', 'ENABLED'])
          .meta({
            description:
              'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
          })
          .exactOptional(),
        statusUpdateInterval: z
          .enum([
            'SECONDS_10',
            'SECONDS_12',
            'SECONDS_15',
            'SECONDS_20',
            'SECONDS_30',
            'SECONDS_60',
            'SECONDS_120',
            'SECONDS_180',
            'SECONDS_240',
            'SECONDS_300',
            'SECONDS_360',
            'SECONDS_420',
            'SECONDS_480',
            'SECONDS_540',
            'SECONDS_600',
          ])
          .meta({
            description:
              'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
          })
          .exactOptional(),
        userMetadata: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/jobTemplates',
    describeRoute({
      operationId: 'ListJobTemplates',
      description:
        'Retrieve a JSON array of up to twenty of your job templates. This will return the templates themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken string returned with the array',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJobTemplatesResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        category: z.string().exactOptional(),
        listBy: z
          .enum(['NAME', 'CREATION_DATE', 'SYSTEM'])
          .meta({
            description:
              "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
          })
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
    '/2017-08-29/jobTemplates',
    describeRoute({
      operationId: 'CreateJobTemplate',
      description:
        'Create a new job template. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateJobTemplateResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        accelerationSettings: z
          .object({
            Mode: z
              .intersection(
                AccelerationModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the conditions when the service will run your job with accelerated transcoding.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
          })
          .exactOptional(),
        category: z
          .string()
          .meta({ description: 'Optional. A category for the job template you are creating' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. A description of the job template you are creating.' })
          .exactOptional(),
        hopDestinations: z
          .array(HopDestinationSchema)
          .meta({
            description:
              'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the job template you are creating.' }),
        priority: z
          .int()
          .min(-50)
          .max(50)
          .meta({
            description:
              "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({
            description:
              "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
          })
          .exactOptional(),
        settings: z
          .object({
            AdAvailOffset: z
              .intersection(
                IntegerMinNegative1000Max1000Schema,
                z
                  .any()
                  .meta({
                    description:
                      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
                  }),
              )
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
                  }),
              )
              .exactOptional(),
            Esam: z
              .intersection(
                EsamSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
                  }),
              )
              .exactOptional(),
            ExtendedDataServices: z
              .intersection(
                ExtendedDataServicesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
                  }),
              )
              .exactOptional(),
            Inputs: z
              .intersection(
                ListOfInputTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
                  }),
              )
              .exactOptional(),
            KantarWatermark: z
              .intersection(
                KantarWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
                  }),
              )
              .exactOptional(),
            MotionImageInserter: z
              .intersection(
                MotionImageInserterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
                  }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
                  }),
              )
              .exactOptional(),
            NielsenNonLinearWatermark: z
              .intersection(
                NielsenNonLinearWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
                  }),
              )
              .exactOptional(),
            OutputGroups: z
              .intersection(
                ListOfOutputGroupSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
                  }),
              )
              .exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
                  }),
              )
              .exactOptional(),
            TimedMetadataInsertion: z
              .intersection(
                TimedMetadataInsertionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
          }),
        statusUpdateInterval: z
          .enum([
            'SECONDS_10',
            'SECONDS_12',
            'SECONDS_15',
            'SECONDS_20',
            'SECONDS_30',
            'SECONDS_60',
            'SECONDS_120',
            'SECONDS_180',
            'SECONDS_240',
            'SECONDS_300',
            'SECONDS_360',
            'SECONDS_420',
            'SECONDS_480',
            'SECONDS_540',
            'SECONDS_600',
          ])
          .meta({
            description:
              'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/presets',
    describeRoute({
      operationId: 'ListPresets',
      description:
        'Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves, not just a list of them. To retrieve the next twenty presets, use the nextToken string returned with the array.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListPresetsResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        category: z.string().exactOptional(),
        listBy: z
          .enum(['NAME', 'CREATION_DATE', 'SYSTEM'])
          .meta({
            description:
              "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
          })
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
    '/2017-08-29/presets',
    describeRoute({
      operationId: 'CreatePreset',
      description:
        'Create a new preset. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreatePresetResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        category: z
          .string()
          .meta({ description: 'Optional. A category for the preset you are creating.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. A description of the preset you are creating.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the preset you are creating.' }),
        settings: z
          .object({
            AudioDescriptions: z
              .intersection(
                ListOfAudioDescriptionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
                  }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionPresetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
                  }),
              )
              .exactOptional(),
            ContainerSettings: z
              .intersection(
                ContainerSettingsSchema,
                z.any().meta({ description: 'Container specific settings.' }),
              )
              .exactOptional(),
            VideoDescription: z
              .intersection(
                VideoDescriptionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for preset' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/queues',
    describeRoute({
      operationId: 'ListQueues',
      description:
        'Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves, not just a list of them. To retrieve the next twenty queues, use the nextToken string returned with the array.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListQueuesResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        listBy: z
          .enum(['NAME', 'CREATION_DATE'])
          .meta({
            description:
              "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
          })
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
    '/2017-08-29/queues',
    describeRoute({
      operationId: 'CreateQueue',
      description:
        'Create a new transcoding queue. For information about queues, see Working With Queues in the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateQueueResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        description: z
          .string()
          .meta({ description: 'Optional. A description of the queue that you are creating.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the queue that you are creating.' }),
        pricingPlan: z
          .enum(['ON_DEMAND', 'RESERVED'])
          .meta({
            description:
              'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
          })
          .exactOptional(),
        reservationPlanSettings: z
          .object({
            Commitment: z
              .intersection(
                CommitmentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The length of the term of your reserved queue pricing plan commitment.',
                  }),
              )
              .exactOptional(),
            RenewalType: z
              .intersection(
                RenewalTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
                  }),
              )
              .exactOptional(),
            ReservedSlots: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
          })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'PAUSED'])
          .meta({
            description:
              "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/jobTemplates/:name',
    describeRoute({
      operationId: 'GetJobTemplate',
      description: 'Retrieve the JSON for a specific job template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetJobTemplateResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/jobTemplates/:name',
    describeRoute({
      operationId: 'UpdateJobTemplate',
      description: 'Modify one of your existing job templates.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateJobTemplateResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
        accelerationSettings: z
          .object({
            Mode: z
              .intersection(
                AccelerationModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the conditions when the service will run your job with accelerated transcoding.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
          })
          .exactOptional(),
        category: z
          .string()
          .meta({ description: 'The new category for the job template, if you are changing it.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The new description for the job template, if you are changing it.',
          })
          .exactOptional(),
        hopDestinations: z
          .array(HopDestinationSchema)
          .meta({ description: 'Optional list of hop destinations.' })
          .exactOptional(),
        priority: z
          .int()
          .min(-50)
          .max(50)
          .meta({
            description:
              "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The new queue for the job template, if you are changing it.' })
          .exactOptional(),
        settings: z
          .object({
            AdAvailOffset: z
              .intersection(
                IntegerMinNegative1000Max1000Schema,
                z
                  .any()
                  .meta({
                    description:
                      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
                  }),
              )
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
                  }),
              )
              .exactOptional(),
            Esam: z
              .intersection(
                EsamSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
                  }),
              )
              .exactOptional(),
            ExtendedDataServices: z
              .intersection(
                ExtendedDataServicesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
                  }),
              )
              .exactOptional(),
            Inputs: z
              .intersection(
                ListOfInputTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
                  }),
              )
              .exactOptional(),
            KantarWatermark: z
              .intersection(
                KantarWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
                  }),
              )
              .exactOptional(),
            MotionImageInserter: z
              .intersection(
                MotionImageInserterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
                  }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
                  }),
              )
              .exactOptional(),
            NielsenNonLinearWatermark: z
              .intersection(
                NielsenNonLinearWatermarkSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
                  }),
              )
              .exactOptional(),
            OutputGroups: z
              .intersection(
                ListOfOutputGroupSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
                  }),
              )
              .exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
                  }),
              )
              .exactOptional(),
            TimedMetadataInsertion: z
              .intersection(
                TimedMetadataInsertionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
          })
          .exactOptional(),
        statusUpdateInterval: z
          .enum([
            'SECONDS_10',
            'SECONDS_12',
            'SECONDS_15',
            'SECONDS_20',
            'SECONDS_30',
            'SECONDS_60',
            'SECONDS_120',
            'SECONDS_180',
            'SECONDS_240',
            'SECONDS_300',
            'SECONDS_360',
            'SECONDS_420',
            'SECONDS_480',
            'SECONDS_540',
            'SECONDS_600',
          ])
          .meta({
            description:
              'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2017-08-29/jobTemplates/:name',
    describeRoute({
      operationId: 'DeleteJobTemplate',
      description: 'Permanently delete a job template you have created.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteJobTemplateResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/policy',
    describeRoute({
      operationId: 'GetPolicy',
      description: 'Retrieve the JSON for your policy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPolicyResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2017-08-29/policy',
    describeRoute({
      operationId: 'PutPolicy',
      description:
        'Create or change your policy. For more information about policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutPolicyResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        policy: z
          .object({
            HttpInputs: z
              .intersection(
                InputPolicySchema,
                z.any().meta({ description: 'Allow or disallow jobs that specify HTTP inputs.' }),
              )
              .exactOptional(),
            HttpsInputs: z
              .intersection(
                InputPolicySchema,
                z.any().meta({ description: 'Allow or disallow jobs that specify HTTPS inputs.' }),
              )
              .exactOptional(),
            S3Inputs: z
              .intersection(
                InputPolicySchema,
                z
                  .any()
                  .meta({ description: 'Allow or disallow jobs that specify Amazon S3 inputs.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2017-08-29/policy',
    describeRoute({
      operationId: 'DeletePolicy',
      description: 'Permanently delete a policy that you created.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeletePolicyResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2017-08-29/presets/:name',
    describeRoute({
      operationId: 'GetPreset',
      description: 'Retrieve the JSON for a specific preset.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPresetResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/presets/:name',
    describeRoute({
      operationId: 'UpdatePreset',
      description: 'Modify one of your existing presets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdatePresetResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
        category: z
          .string()
          .meta({ description: 'The new category for the preset, if you are changing it.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The new description for the preset, if you are changing it.' })
          .exactOptional(),
        settings: z
          .object({
            AudioDescriptions: z
              .intersection(
                ListOfAudioDescriptionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
                  }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionPresetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
                  }),
              )
              .exactOptional(),
            ContainerSettings: z
              .intersection(
                ContainerSettingsSchema,
                z.any().meta({ description: 'Container specific settings.' }),
              )
              .exactOptional(),
            VideoDescription: z
              .intersection(
                VideoDescriptionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for preset' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2017-08-29/presets/:name',
    describeRoute({
      operationId: 'DeletePreset',
      description: 'Permanently delete a preset you have created.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeletePresetResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/queues/:name',
    describeRoute({
      operationId: 'GetQueue',
      description: 'Retrieve the JSON for a specific queue.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetQueueResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/queues/:name',
    describeRoute({
      operationId: 'UpdateQueue',
      description: 'Modify one of your existing queues.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateQueueResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
        description: z
          .string()
          .meta({ description: 'The new description for the queue, if you are changing it.' })
          .exactOptional(),
        reservationPlanSettings: z
          .object({
            Commitment: z
              .intersection(
                CommitmentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The length of the term of your reserved queue pricing plan commitment.',
                  }),
              )
              .exactOptional(),
            RenewalType: z
              .intersection(
                RenewalTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
                  }),
              )
              .exactOptional(),
            ReservedSlots: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
          })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'PAUSED'])
          .meta({
            description:
              "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2017-08-29/queues/:name',
    describeRoute({
      operationId: 'DeleteQueue',
      description: 'Permanently delete a queue you have created.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteQueueResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/2017-08-29/endpoints',
    describeRoute({
      operationId: 'DescribeEndpoints',
      description:
        'Send an request with an empty body to the regional API endpoint to get your account API endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeEndpointsResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        maxResults: z
          .int()
          .meta({
            description:
              'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
          })
          .exactOptional(),
        mode: z
          .enum(['DEFAULT', 'GET_ONLY'])
          .meta({
            description:
              "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2017-08-29/certificates/:arn',
    describeRoute({
      operationId: 'DisassociateCertificate',
      description:
        'Removes an association between the Amazon Resource Name (ARN) of an AWS Certificate Manager (ACM) certificate and an AWS Elemental MediaConvert resource.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateCertificateResponseSchema) },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ arn: z.string() })),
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
    '/2017-08-29/tags/:arn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Retrieve the tags for a MediaConvert resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ arn: z.string() })),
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
    '/2017-08-29/tags/:arn',
    describeRoute({
      operationId: 'UntagResource',
      description:
        'Remove tags from a MediaConvert queue, preset, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-resources.html',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ arn: z.string() })),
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
        tagKeys: z
          .array(StringSchema)
          .meta({ description: 'The keys of the tags that you want to remove from the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2017-08-29/tags',
    describeRoute({
      operationId: 'TagResource',
      description:
        'Add tags to a MediaConvert queue, preset, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-resources.html',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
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
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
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
        arn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
