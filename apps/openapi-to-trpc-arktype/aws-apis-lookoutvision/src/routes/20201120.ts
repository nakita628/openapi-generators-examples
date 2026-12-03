import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDatasetResponseSchema,
  CreateModelResponseSchema,
  CreateProjectResponseSchema,
  DatasetGroundTruthManifestSchema,
  DeleteDatasetResponseSchema,
  DeleteModelResponseSchema,
  DeleteProjectResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeModelPackagingJobResponseSchema,
  DescribeModelResponseSchema,
  DescribeProjectResponseSchema,
  DetectAnomaliesResponseSchema,
  GreengrassConfigurationSchema,
  ListDatasetEntriesResponseSchema,
  ListModelPackagingJobsResponseSchema,
  ListModelsResponseSchema,
  ListProjectsResponseSchema,
  ListTagsForResourceResponseSchema,
  S3LocationSchema,
  StartModelPackagingJobResponseSchema,
  StartModelResponseSchema,
  StopModelResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
  UpdateDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20201120Router = t.router({
  post20201120ProjectsProjectNameDatasets: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        DatasetType: type('string')
          .and(/train|test/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          ),
        'DatasetSource?': type({
          'GroundTruthManifest?': type(DatasetGroundTruthManifestSchema).and(
            type('unknown').describe('Location information for the manifest file.'),
          ),
        }).describe(
          'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
        ),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModels: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': type('string')
          .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModels: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Description?': type('string')
          .and(/[0-9A-Za-z\.\-_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A description for the version of the model.'),
        OutputConfig: type({
          'S3Location?': type(S3LocationSchema).and(
            type('unknown').describe('The S3 location for the output.'),
          ),
        }).describe('The S3 location where Amazon Lookout for Vision saves model training files.'),
        'KmsKeyId?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe('A set of tags (key-value pairs) that you want to attach to the model.'),
      }),
    )
    .output(CreateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120Projects: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120Projects: t.procedure
    .input(
      type({
        ProjectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name for the project.'),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        datasetType: type('string')
          .and(/train|test/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameDatasetsDatasetType: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        datasetType: type('string')
          .and(/train|test/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        modelVersion: type('string')
          .and(/([1-9][0-9]*|latest)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(DescribeModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectNameModelsModelVersion: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        modelVersion: type('string')
          .and(/([1-9][0-9]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectName: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120ProjectsProjectName: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobsJobName: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        jobName: type('string')
          .and(/[a-zA-Z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeModelPackagingJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionDetectContentType: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        modelVersion: type('string')
          .and(/([1-9][0-9]*|latest)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
        Body: type('string').describe('The unencrypted image bytes that you want to analyze. '),
      }),
    )
    .output(DetectAnomaliesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        datasetType: type('string')
          .and(/train|test/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
        'labeled?': 'boolean',
        'anomalyClass?': type('string')
          .and(/(normal|anomaly)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nextToken?': type('string')
          .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'sourceRefContains?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDatasetEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20201120ProjectsProjectNameDatasetsDatasetTypeEntries: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        datasetType: type('string')
          .and(/train|test/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
        Changes: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'),
          )
          .describe('The entries to add to the dataset.'),
      }),
    )
    .output(UpdateDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': type('string')
          .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListModelPackagingJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelpackagingjobs: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ModelVersion: type('string')
          .and(/([1-9][0-9]*|latest)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(' The version of the model within the project that you want to package. '),
        'JobName?': type('string')
          .and(/[a-zA-Z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
          ),
        Configuration: type({
          'Greengrass?': type(GreengrassConfigurationSchema).and(
            type('unknown').describe(
              ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
            ),
          ),
        }).describe(
          ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
        ),
        'Description?': type('string')
          .and(/[a-zA-Z0-9-_. ()':,;?]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description for the model packaging job. '),
      }),
    )
    .output(StartModelPackagingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20201120TagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120TagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        Tags: type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe('The key-value tags to assign to the model.'),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStart: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        modelVersion: type('string')
          .and(/([1-9][0-9]*|latest)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
        MinInferenceUnits: type('number.integer >= 1').describe(
          'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
        ),
        'MaxInferenceUnits?': type('number.integer >= 1').describe(
          "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
        ),
      }),
    )
    .output(StartModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20201120ProjectsProjectNameModelsModelVersionStop: t.procedure
    .input(
      type({
        projectName: type('string')
          .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        modelVersion: type('string')
          .and(/([1-9][0-9]*|latest)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(StopModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20201120TagsResourceArnTagKeys: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tagKeys: type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
