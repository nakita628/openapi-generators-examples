import { t, type UnwrapSchema } from 'elysia'
import {
  ExportSchema,
  ImageSchema,
  ImagePerformanceSchema,
  IterationSchema,
  ProjectSchema,
  SuggestedTagAndRegionSchema,
  TagSchema,
} from '../../components/schemas'

export const ProjectsModel = {
  GetProjectsResponse200: t.Array(ProjectSchema),
  CreateProjectQuery: t.Object({
    name: t.String(),
    description: t.Optional(t.String()),
    domainId: t.Optional(t.String({ format: 'uuid' })),
    classificationType: t.Optional(
      t.UnionEnum(['Multiclass', 'Multilabel'], { default: undefined }),
    ),
    targetExportPlatforms: t.Optional(
      t.Array(
        t.UnionEnum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'], {
          default: undefined,
        }),
      ),
    ),
  }),
  ImportProjectQuery: t.Object({ token: t.String() }),
  GetProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  UpdateProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  ExportProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  CreateImagesFromDataParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  CreateImagesFromDataQuery: t.Object({
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 })),
  }),
  CreateImagesFromDataBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
    }),
  }),
  DeleteImagesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteImagesQuery: t.Object({
    imageIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 256 })),
    allImages: t.Optional(t.Boolean()),
    allIterations: t.Optional(t.Boolean()),
  }),
  CreateImagesFromFilesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetImagesByIdsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetImagesByIdsQuery: t.Object({
    imageIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 256 })),
    iterationId: t.Optional(t.String({ format: 'uuid' })),
  }),
  GetImagesByIdsResponse200: t.Array(ImageSchema),
  CreateImagesFromPredictionsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  CreateImageRegionsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteImageRegionsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteImageRegionsQuery: t.Object({
    regionIds: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
  }),
  QuerySuggestedImagesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  QuerySuggestedImagesQuery: t.Object({ iterationId: t.String({ format: 'uuid' }) }),
  QuerySuggestedImageCountParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  QuerySuggestedImageCountQuery: t.Object({ iterationId: t.String({ format: 'uuid' }) }),
  QuerySuggestedImageCountResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  GetTaggedImagesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetTaggedImagesQuery: t.Object({
    iterationId: t.Optional(t.String({ format: 'uuid' })),
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 })),
    orderBy: t.Optional(t.UnionEnum(['Newest', 'Oldest'], { default: undefined })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 256, default: 50 })),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  GetTaggedImagesResponse200: t.Array(ImageSchema),
  GetTaggedImageCountParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetTaggedImageCountQuery: t.Object({
    iterationId: t.Optional(t.String({ format: 'uuid' })),
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  GetTaggedImageCountResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  CreateImageTagsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteImageTagsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeleteImageTagsQuery: t.Object({
    imageIds: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
    tagIds: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
  }),
  GetUntaggedImagesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetUntaggedImagesQuery: t.Object({
    iterationId: t.Optional(t.String({ format: 'uuid' })),
    orderBy: t.Optional(t.UnionEnum(['Newest', 'Oldest'], { default: undefined })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 256, default: 50 })),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  GetUntaggedImagesResponse200: t.Array(ImageSchema),
  GetUntaggedImageCountParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetUntaggedImageCountQuery: t.Object({ iterationId: t.Optional(t.String({ format: 'uuid' })) }),
  GetUntaggedImageCountResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  CreateImagesFromUrlsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetImageRegionProposalsParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    imageId: t.String({ format: 'uuid' }),
  }),
  GetIterationsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetIterationsResponse200: t.Array(IterationSchema),
  GetIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  DeleteIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  UpdateIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  GetExportsParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  GetExportsResponse200: t.Array(ExportSchema),
  ExportIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  ExportIterationQuery: t.Object({
    platform: t.UnionEnum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'], {
      default: undefined,
    }),
    flavor: t.Optional(
      t.UnionEnum(
        ['Linux', 'Windows', 'ONNX10', 'ONNX12', 'ARM', 'TensorFlowNormal', 'TensorFlowLite'],
        { default: undefined },
      ),
    ),
  }),
  GetIterationPerformanceParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  GetIterationPerformanceQuery: t.Object({
    threshold: t.Optional(t.Number({ format: 'float' })),
    overlapThreshold: t.Optional(t.Number({ format: 'float' })),
  }),
  GetImagePerformancesParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  GetImagePerformancesQuery: t.Object({
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 })),
    orderBy: t.Optional(t.UnionEnum(['Newest', 'Oldest'], { default: undefined })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 256, default: 50 })),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  GetImagePerformancesResponse200: t.Array(ImagePerformanceSchema),
  GetImagePerformanceCountParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  GetImagePerformanceCountQuery: t.Object({
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  GetImagePerformanceCountResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  PublishIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  PublishIterationQuery: t.Object({ publishName: t.String(), predictionId: t.String() }),
  PublishIterationResponse200: t.Boolean(),
  UnpublishIterationParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    iterationId: t.String({ format: 'uuid' }),
  }),
  DeletePredictionParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  DeletePredictionQuery: t.Object({
    ids: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
  }),
  QueryPredictionsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  QuickTestImageParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  QuickTestImageQuery: t.Object({
    iterationId: t.Optional(t.String({ format: 'uuid' })),
    store: t.Optional(t.Boolean({ default: true })),
  }),
  QuickTestImageBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
    }),
  }),
  QuickTestImageUrlParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  QuickTestImageUrlQuery: t.Object({
    iterationId: t.Optional(t.String({ format: 'uuid' })),
    store: t.Optional(t.Boolean({ default: true })),
  }),
  GetTagsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  GetTagsQuery: t.Object({ iterationId: t.Optional(t.String({ format: 'uuid' })) }),
  GetTagsResponse200: t.Array(TagSchema),
  CreateTagParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  CreateTagQuery: t.Object({
    name: t.String(),
    description: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['Regular', 'Negative'], { default: undefined })),
  }),
  GetTagParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    tagId: t.String({ format: 'uuid' }),
  }),
  GetTagQuery: t.Object({ iterationId: t.Optional(t.String({ format: 'uuid' })) }),
  DeleteTagParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    tagId: t.String({ format: 'uuid' }),
  }),
  UpdateTagParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    tagId: t.String({ format: 'uuid' }),
  }),
  SuggestTagsAndRegionsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  SuggestTagsAndRegionsQuery: t.Object({
    iterationId: t.String({ format: 'uuid' }),
    imageIds: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
  }),
  SuggestTagsAndRegionsResponse200: t.Array(SuggestedTagAndRegionSchema),
  TrainProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  TrainProjectQuery: t.Object({
    trainingType: t.Optional(t.UnionEnum(['Regular', 'Advanced'], { default: undefined })),
    reservedBudgetInHours: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    forceTrain: t.Optional(t.Boolean({ default: false })),
    notificationEmailAddress: t.Optional(t.String()),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
