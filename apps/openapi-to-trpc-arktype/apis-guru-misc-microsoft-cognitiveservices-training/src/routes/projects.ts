import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExportSchema,
  ImageCreateSummarySchema,
  ImageFileCreateEntrySchema,
  ImageIdCreateEntrySchema,
  ImagePerformanceSchema,
  ImagePredictionSchema,
  ImageRegionCreateEntrySchema,
  ImageRegionCreateSummarySchema,
  ImageRegionProposalSchema,
  ImageSchema,
  ImageTagCreateEntrySchema,
  ImageTagCreateSummarySchema,
  ImageUrlCreateEntrySchema,
  IterationPerformanceSchema,
  IterationSchema,
  PredictionQueryResultSchema,
  PredictionQueryTagSchema,
  ProjectExportSchema,
  ProjectSchema,
  ProjectSettingsSchema,
  SuggestedTagAndRegionQuerySchema,
  SuggestedTagAndRegionSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.output(type(ProjectSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure
    .input(
      type({
        name: 'string',
        'description?': 'string',
        'domainId?': 'string.uuid',
        'classificationType?': "'Multiclass' | 'Multilabel'",
        'targetExportPlatforms?': type(
          "'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'",
        ).array(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsImport: t.procedure
    .input(type({ token: 'string' }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure.input(type({ projectId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProjectsProjectId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the date this project was created.'),
        description: type('string | null').describe('Gets or sets the description of the project.'),
        'drModeEnabled?': type('boolean | null').describe(
          'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
        ),
        'id?': type('string.uuid').describe('Gets the project id.'),
        'lastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the date this project was last modified.'),
        name: type('string').describe('Gets or sets the name of the project.'),
        settings: ProjectSettingsSchema,
        'status?': type("'Succeeded' | 'Importing' | 'Failed'").describe(
          'Gets the status of the project.',
        ),
        'thumbnailUri?': type('string').describe('Gets the thumbnail url representing the image.'),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdExport: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(ProjectExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImages: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'tagIds?': type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImages: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'imageIds?': type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        'allImages?': 'boolean',
        'allIterations?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesFiles: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'images?': type(ImageFileCreateEntrySchema).array(),
        'tagIds?': 'string.uuid[]',
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'imageIds?': type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        'iterationId?': 'string.uuid',
      }),
    )
    .output(type(ImageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesPredictions: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'images?': type(ImageIdCreateEntrySchema).array(),
        'tagIds?': 'string.uuid[]',
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesRegions: t.procedure
    .input(
      type({ projectId: 'string.uuid', 'regions?': type(ImageRegionCreateEntrySchema).array() }),
    )
    .output(ImageRegionCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesRegions: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        regionIds: type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggested: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        'continuation?': type('string').describe(
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        ),
        'maxCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum number of results you want to be returned in the response.',
        ),
        'session?': type('string').describe(
          'SessionId for database query. Initially set to null but later used to paginate.',
        ),
        'sortBy?': type("'UncertaintyAscending' | 'UncertaintyDescending'").describe(
          'OrderBy. Ordering mechanism for your results.',
        ),
        'tagIds?': type('string.uuid[]').describe(
          'Existing TagIds in project to filter suggested tags on.',
        ),
        'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
      }),
    )
    .output(SuggestedTagAndRegionQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggestedCount: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        'tagIds?': type('string.uuid[]').describe(
          'Existing TagIds in project to get suggested tags count for.',
        ),
        'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
      }),
    )
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTagged: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'iterationId?': 'string.uuid',
        'tagIds?': type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        'orderBy?': "'Newest' | 'Oldest'",
        'take?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ImageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTaggedCount: t.procedure
    .input(
      type({ projectId: 'string.uuid', 'iterationId?': 'string.uuid', 'tagIds?': 'string.uuid[]' }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesTags: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'tags?': type(ImageTagCreateEntrySchema)
          .array()
          .describe('Image Tag entries to include in this batch.'),
      }),
    )
    .output(ImageTagCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesTags: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        imageIds: type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        tagIds: type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntagged: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'iterationId?': 'string.uuid',
        'orderBy?': "'Newest' | 'Oldest'",
        'take?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ImageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntaggedCount: t.procedure
    .input(type({ projectId: 'string.uuid', 'iterationId?': 'string.uuid' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesUrls: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'images?': type(ImageUrlCreateEntrySchema).array(),
        'tagIds?': 'string.uuid[]',
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesImageIdRegionproposals: t.procedure
    .input(type({ projectId: 'string.uuid', imageId: 'string.uuid' }))
    .output(ImageRegionProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterations: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(type(IterationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationId: t.procedure
    .input(type({ projectId: 'string.uuid', iterationId: 'string.uuid' }))
    .output(IterationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationId: t.procedure
    .input(type({ projectId: 'string.uuid', iterationId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdIterationsIterationId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
          'Gets the classification type of the project.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the time this iteration was completed.'),
        'domainId?': type('string.uuid | null').describe(
          'Get or sets a guid of the domain the iteration has been trained on.',
        ),
        'exportable?': type('boolean').describe(
          'Whether the iteration can be exported to another format for download.',
        ),
        'exportableTo?': type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'")
          .array()
          .describe('A set of platforms this iteration can export to.'),
        'id?': type('string.uuid').describe('Gets the id of the iteration.'),
        'lastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the time this iteration was last modified.'),
        name: type('string').describe('Gets or sets the name of the iteration.'),
        'originalPublishResourceId?': type('string').describe(
          'Resource Provider Id this iteration was originally published to.',
        ),
        'publishName?': type('string').describe('Name of the published model.'),
        'reservedBudgetInHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets the reserved advanced training budget for the iteration.'),
        'status?': type('string').describe('Gets the current iteration status.'),
        'trainedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets the time this iteration was last modified.'),
        'trainingTimeInMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets the training time for the iteration.'),
        'trainingType?': type("'Regular' | 'Advanced'").describe(
          'Gets the training type of the iteration.',
        ),
      }),
    )
    .output(IterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(type({ projectId: 'string.uuid', iterationId: 'string.uuid' }))
    .output(type(ExportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        platform: "'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'",
        'flavor?':
          "'Linux' | 'Windows' | 'ONNX10' | 'ONNX12' | 'ARM' | 'TensorFlowNormal' | 'TensorFlowLite'",
      }),
    )
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformance: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        'threshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'overlapThreshold?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .output(IterationPerformanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImages: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        'tagIds?': type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        'orderBy?': "'Newest' | 'Oldest'",
        'take?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ImagePerformanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImagesCount: t.procedure
    .input(
      type({ projectId: 'string.uuid', iterationId: 'string.uuid', 'tagIds?': 'string.uuid[]' }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        publishName: 'string',
        predictionId: 'string',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(type({ projectId: 'string.uuid', iterationId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPredictions: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        ids: type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPredictionsQuery: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'application?': 'string',
        'continuation?': 'string',
        'endTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'iterationId?': 'string.uuid | null',
        'maxCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?': "'Newest' | 'Oldest' | 'Suggested'",
        'session?': 'string',
        'startTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type(PredictionQueryTagSchema).array(),
      }),
    )
    .output(PredictionQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestImage: t.procedure
    .input(type({ projectId: 'string.uuid', 'iterationId?': 'string.uuid', 'store?': 'boolean' }))
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestUrl: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'iterationId?': 'string.uuid',
        'store?': 'boolean',
        url: type('string').describe('Url of the image.'),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTags: t.procedure
    .input(type({ projectId: 'string.uuid', 'iterationId?': 'string.uuid' }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTags: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        name: 'string',
        'description?': 'string',
        'type?': "'Regular' | 'Negative'",
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTagsTagId: t.procedure
    .input(type({ projectId: 'string.uuid', tagId: 'string.uuid', 'iterationId?': 'string.uuid' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTagsTagId: t.procedure
    .input(type({ projectId: 'string.uuid', tagId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdTagsTagId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        tagId: 'string.uuid',
        description: type('string | null').describe('Gets or sets the description of the tag.'),
        'id?': type('string.uuid').describe('Gets the Tag ID.'),
        'imageCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets the number of images with this tag.'),
        name: type('string').describe('Gets or sets the name of the tag.'),
        type: type("'Regular' | 'Negative'").describe('Gets or sets the type of the tag.'),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTagsandregionsSuggestions: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        iterationId: 'string.uuid',
        imageIds: type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
      }),
    )
    .output(type(SuggestedTagAndRegionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTrain: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'trainingType?': "'Regular' | 'Advanced'",
        'reservedBudgetInHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceTrain?': 'boolean',
        'notificationEmailAddress?': 'string',
        'selectedTags?': type('string.uuid[]').describe(
          'List of tags selected for this training session, other tags in the project will be ignored.',
        ),
      }),
    )
    .output(IterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
