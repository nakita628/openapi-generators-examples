import { t, type UnwrapSchema } from 'elysia'
import {
  AccelerationModeSchema,
  AvailBlankingSchema,
  CommitmentSchema,
  ContainerSettingsSchema,
  EsamSettingsSchema,
  ExtendedDataServicesSchema,
  HopDestinationSchema,
  InputPolicySchema,
  KantarWatermarkSettingsSchema,
  MotionImageInserterSchema,
  NielsenConfigurationSchema,
  NielsenNonLinearWatermarkSettingsSchema,
  RenewalTypeSchema,
  TimecodeConfigSchema,
  TimedMetadataInsertionSchema,
  VideoDescriptionSchema,
  IntegerSchema,
  IntegerMinNegative1000Max1000Schema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionPresetSchema,
  ListOfInputSchema,
  ListOfInputTemplateSchema,
  ListOfOutputGroupSchema,
  StringSchema,
} from '../../components/schemas'

export const _20170829Model = {
  AssociateCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateCertificateBody: t.Object({
    arn: t.String({
      description:
        'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
    }),
  }),
  GetJobParams: t.Object({ id: t.String() }),
  GetJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobParams: t.Object({ id: t.String() }),
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description:
          'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
        default: undefined,
      }),
    ),
    queue: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['SUBMITTED', 'PROGRESSING', 'COMPLETE', 'CANCELED', 'ERROR'], {
        description: "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobBody: t.Object({
    accelerationSettings: t.Optional(
      t.Object(
        { Mode: t.Optional(t.Intersect([AccelerationModeSchema, t.Unknown()])) },
        {
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
        },
      ),
    ),
    billingTagsSource: t.Optional(
      t.UnionEnum(['QUEUE', 'PRESET', 'JOB_TEMPLATE', 'JOB'], {
        description:
          'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
        default: undefined,
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
      }),
    ),
    hopDestinations: t.Optional(
      t.Array(HopDestinationSchema, {
        description:
          'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
      }),
    ),
    jobTemplate: t.Optional(
      t.String({
        description:
          'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: -50,
        maximum: 50,
        description:
          "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      }),
    ),
    queue: t.Optional(
      t.String({
        description:
          "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
      }),
    ),
    role: t.String({
      description:
        'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
    }),
    settings: t.Object(
      {
        AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
        AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
        Esam: t.Optional(t.Intersect([EsamSettingsSchema, t.Unknown()])),
        ExtendedDataServices: t.Optional(t.Intersect([ExtendedDataServicesSchema, t.Unknown()])),
        Inputs: t.Optional(t.Intersect([ListOfInputSchema, t.Unknown()])),
        KantarWatermark: t.Optional(t.Intersect([KantarWatermarkSettingsSchema, t.Unknown()])),
        MotionImageInserter: t.Optional(t.Intersect([MotionImageInserterSchema, t.Unknown()])),
        NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
        NielsenNonLinearWatermark: t.Optional(
          t.Intersect([NielsenNonLinearWatermarkSettingsSchema, t.Unknown()]),
        ),
        OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
        TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
        TimedMetadataInsertion: t.Optional(
          t.Intersect([TimedMetadataInsertionSchema, t.Unknown()]),
        ),
      },
      { description: 'JobSettings contains all the transcode settings for a job.' },
    ),
    simulateReservedQueue: t.Optional(
      t.UnionEnum(['DISABLED', 'ENABLED'], {
        description:
          'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
        default: undefined,
      }),
    ),
    statusUpdateInterval: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          default: undefined,
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
      }),
    ),
    userMetadata: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
      }),
    ),
  }),
  ListJobTemplatesQuery: t.Object({
    category: t.Optional(t.String()),
    listBy: t.Optional(
      t.UnionEnum(['NAME', 'CREATION_DATE', 'SYSTEM'], {
        description:
          "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
        default: undefined,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description:
          'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListJobTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateBody: t.Object({
    accelerationSettings: t.Optional(
      t.Object(
        { Mode: t.Optional(t.Intersect([AccelerationModeSchema, t.Unknown()])) },
        {
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
        },
      ),
    ),
    category: t.Optional(
      t.String({ description: 'Optional. A category for the job template you are creating' }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. A description of the job template you are creating.' }),
    ),
    hopDestinations: t.Optional(
      t.Array(HopDestinationSchema, {
        description:
          'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
      }),
    ),
    name: t.String({ description: 'The name of the job template you are creating.' }),
    priority: t.Optional(
      t.Integer({
        minimum: -50,
        maximum: 50,
        description:
          "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      }),
    ),
    queue: t.Optional(
      t.String({
        description:
          "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
      }),
    ),
    settings: t.Object(
      {
        AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
        AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
        Esam: t.Optional(t.Intersect([EsamSettingsSchema, t.Unknown()])),
        ExtendedDataServices: t.Optional(t.Intersect([ExtendedDataServicesSchema, t.Unknown()])),
        Inputs: t.Optional(t.Intersect([ListOfInputTemplateSchema, t.Unknown()])),
        KantarWatermark: t.Optional(t.Intersect([KantarWatermarkSettingsSchema, t.Unknown()])),
        MotionImageInserter: t.Optional(t.Intersect([MotionImageInserterSchema, t.Unknown()])),
        NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
        NielsenNonLinearWatermark: t.Optional(
          t.Intersect([NielsenNonLinearWatermarkSettingsSchema, t.Unknown()]),
        ),
        OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
        TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
        TimedMetadataInsertion: t.Optional(
          t.Intersect([TimedMetadataInsertionSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      },
    ),
    statusUpdateInterval: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          default: undefined,
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      }),
    ),
  }),
  ListPresetsQuery: t.Object({
    category: t.Optional(t.String()),
    listBy: t.Optional(
      t.UnionEnum(['NAME', 'CREATION_DATE', 'SYSTEM'], {
        description:
          "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
        default: undefined,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description:
          'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPresetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePresetBody: t.Object({
    category: t.Optional(
      t.String({ description: 'Optional. A category for the preset you are creating.' }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. A description of the preset you are creating.' }),
    ),
    name: t.String({ description: 'The name of the preset you are creating.' }),
    settings: t.Object(
      {
        AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
        CaptionDescriptions: t.Optional(
          t.Intersect([ListOfCaptionDescriptionPresetSchema, t.Unknown()]),
        ),
        ContainerSettings: t.Optional(t.Intersect([ContainerSettingsSchema, t.Unknown()])),
        VideoDescription: t.Optional(t.Intersect([VideoDescriptionSchema, t.Unknown()])),
      },
      { description: 'Settings for preset' },
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      }),
    ),
  }),
  ListQueuesQuery: t.Object({
    listBy: t.Optional(
      t.UnionEnum(['NAME', 'CREATION_DATE'], {
        description:
          "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
        default: undefined,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description:
          'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQueueBody: t.Object({
    description: t.Optional(
      t.String({ description: 'Optional. A description of the queue that you are creating.' }),
    ),
    name: t.String({ description: 'The name of the queue that you are creating.' }),
    pricingPlan: t.Optional(
      t.UnionEnum(['ON_DEMAND', 'RESERVED'], {
        description:
          'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
        default: undefined,
      }),
    ),
    reservationPlanSettings: t.Optional(
      t.Object(
        {
          Commitment: t.Optional(t.Intersect([CommitmentSchema, t.Unknown()])),
          RenewalType: t.Optional(t.Intersect([RenewalTypeSchema, t.Unknown()])),
          ReservedSlots: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        {
          description:
            'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'PAUSED'], {
        description:
          "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      }),
    ),
  }),
  GetJobTemplateParams: t.Object({ name: t.String() }),
  GetJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobTemplateParams: t.Object({ name: t.String() }),
  UpdateJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobTemplateBody: t.Object({
    accelerationSettings: t.Optional(
      t.Object(
        { Mode: t.Optional(t.Intersect([AccelerationModeSchema, t.Unknown()])) },
        {
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
        },
      ),
    ),
    category: t.Optional(
      t.String({ description: 'The new category for the job template, if you are changing it.' }),
    ),
    description: t.Optional(
      t.String({
        description: 'The new description for the job template, if you are changing it.',
      }),
    ),
    hopDestinations: t.Optional(
      t.Array(HopDestinationSchema, { description: 'Optional list of hop destinations.' }),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: -50,
        maximum: 50,
        description:
          "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      }),
    ),
    queue: t.Optional(
      t.String({ description: 'The new queue for the job template, if you are changing it.' }),
    ),
    settings: t.Optional(
      t.Object(
        {
          AdAvailOffset: t.Optional(
            t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()]),
          ),
          AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
          Esam: t.Optional(t.Intersect([EsamSettingsSchema, t.Unknown()])),
          ExtendedDataServices: t.Optional(t.Intersect([ExtendedDataServicesSchema, t.Unknown()])),
          Inputs: t.Optional(t.Intersect([ListOfInputTemplateSchema, t.Unknown()])),
          KantarWatermark: t.Optional(t.Intersect([KantarWatermarkSettingsSchema, t.Unknown()])),
          MotionImageInserter: t.Optional(t.Intersect([MotionImageInserterSchema, t.Unknown()])),
          NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
          NielsenNonLinearWatermark: t.Optional(
            t.Intersect([NielsenNonLinearWatermarkSettingsSchema, t.Unknown()]),
          ),
          OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
          TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
          TimedMetadataInsertion: t.Optional(
            t.Intersect([TimedMetadataInsertionSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
        },
      ),
    ),
    statusUpdateInterval: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          default: undefined,
        },
      ),
    ),
  }),
  DeleteJobTemplateParams: t.Object({ name: t.String() }),
  DeleteJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPolicyBody: t.Object({
    policy: t.Object(
      {
        HttpInputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
        HttpsInputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
        S3Inputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
      },
      {
        description:
          'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      },
    ),
  }),
  DeletePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPresetParams: t.Object({ name: t.String() }),
  GetPresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePresetParams: t.Object({ name: t.String() }),
  UpdatePresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePresetBody: t.Object({
    category: t.Optional(
      t.String({ description: 'The new category for the preset, if you are changing it.' }),
    ),
    description: t.Optional(
      t.String({ description: 'The new description for the preset, if you are changing it.' }),
    ),
    settings: t.Optional(
      t.Object(
        {
          AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
          CaptionDescriptions: t.Optional(
            t.Intersect([ListOfCaptionDescriptionPresetSchema, t.Unknown()]),
          ),
          ContainerSettings: t.Optional(t.Intersect([ContainerSettingsSchema, t.Unknown()])),
          VideoDescription: t.Optional(t.Intersect([VideoDescriptionSchema, t.Unknown()])),
        },
        { description: 'Settings for preset' },
      ),
    ),
  }),
  DeletePresetParams: t.Object({ name: t.String() }),
  DeletePresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetQueueParams: t.Object({ name: t.String() }),
  GetQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueParams: t.Object({ name: t.String() }),
  UpdateQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueBody: t.Object({
    description: t.Optional(
      t.String({ description: 'The new description for the queue, if you are changing it.' }),
    ),
    reservationPlanSettings: t.Optional(
      t.Object(
        {
          Commitment: t.Optional(t.Intersect([CommitmentSchema, t.Unknown()])),
          RenewalType: t.Optional(t.Intersect([RenewalTypeSchema, t.Unknown()])),
          ReservedSlots: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        {
          description:
            'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'PAUSED'], {
        description:
          "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
        default: undefined,
      }),
    ),
  }),
  DeleteQueueParams: t.Object({ name: t.String() }),
  DeleteQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeEndpointsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeEndpointsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['DEFAULT', 'GET_ONLY'], {
        description:
          "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
        default: undefined,
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
      }),
    ),
  }),
  DisassociateCertificateParams: t.Object({ arn: t.String() }),
  DisassociateCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceParams: t.Object({ arn: t.String() }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceParams: t.Object({ arn: t.String() }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    tagKeys: t.Optional(
      t.Array(StringSchema, {
        description: 'The keys of the tags that you want to remove from the resource.',
      }),
    ),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    arn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
    }),
    tags: t.Record(t.String(), StringSchema, {
      description:
        'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
    }),
  }),
} as const

export type _20170829Model = {
  [k in keyof typeof _20170829Model]: UnwrapSchema<(typeof _20170829Model)[k]>
}
