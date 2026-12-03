import { Elysia, t } from 'elysia'
import {
  BoundingBoxSchema,
  CustomVisionErrorSchema,
  ExportSchema,
  ImageSchema,
  ImageCreateResultSchema,
  ImageCreateSummarySchema,
  ImageFileCreateBatchSchema,
  ImageFileCreateEntrySchema,
  ImageIdCreateBatchSchema,
  ImageIdCreateEntrySchema,
  ImagePerformanceSchema,
  ImagePredictionSchema,
  ImageProcessingSettingsSchema,
  ImageRegionSchema,
  ImageRegionCreateBatchSchema,
  ImageRegionCreateEntrySchema,
  ImageRegionCreateResultSchema,
  ImageRegionCreateSummarySchema,
  ImageRegionProposalSchema,
  ImageTagSchema,
  ImageTagCreateBatchSchema,
  ImageTagCreateEntrySchema,
  ImageTagCreateSummarySchema,
  ImageUrlSchema,
  ImageUrlCreateBatchSchema,
  ImageUrlCreateEntrySchema,
  IterationSchema,
  IterationPerformanceSchema,
  PredictionSchema,
  PredictionQueryResultSchema,
  PredictionQueryTagSchema,
  PredictionQueryTokenSchema,
  ProjectSchema,
  ProjectExportSchema,
  ProjectSettingsSchema,
  RegionSchema,
  RegionProposalSchema,
  StoredImagePredictionSchema,
  StoredSuggestedTagAndRegionSchema,
  SuggestedTagAndRegionSchema,
  SuggestedTagAndRegionQuerySchema,
  SuggestedTagAndRegionQueryTokenSchema,
  TagSchema,
  TagFilterSchema,
  TagPerformanceSchema,
  TrainingParametersSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    CustomVisionError: CustomVisionErrorSchema,
    Export: ExportSchema,
    Image: ImageSchema,
    ImageCreateResult: ImageCreateResultSchema,
    ImageCreateSummary: ImageCreateSummarySchema,
    ImageFileCreateBatch: ImageFileCreateBatchSchema,
    ImageFileCreateEntry: ImageFileCreateEntrySchema,
    ImageIdCreateBatch: ImageIdCreateBatchSchema,
    ImageIdCreateEntry: ImageIdCreateEntrySchema,
    ImagePerformance: ImagePerformanceSchema,
    ImagePrediction: ImagePredictionSchema,
    ImageProcessingSettings: ImageProcessingSettingsSchema,
    ImageRegion: ImageRegionSchema,
    ImageRegionCreateBatch: ImageRegionCreateBatchSchema,
    ImageRegionCreateEntry: ImageRegionCreateEntrySchema,
    ImageRegionCreateResult: ImageRegionCreateResultSchema,
    ImageRegionCreateSummary: ImageRegionCreateSummarySchema,
    ImageRegionProposal: ImageRegionProposalSchema,
    ImageTag: ImageTagSchema,
    ImageTagCreateBatch: ImageTagCreateBatchSchema,
    ImageTagCreateEntry: ImageTagCreateEntrySchema,
    ImageTagCreateSummary: ImageTagCreateSummarySchema,
    ImageUrl: ImageUrlSchema,
    ImageUrlCreateBatch: ImageUrlCreateBatchSchema,
    ImageUrlCreateEntry: ImageUrlCreateEntrySchema,
    Iteration: IterationSchema,
    IterationPerformance: IterationPerformanceSchema,
    Prediction: PredictionSchema,
    PredictionQueryResult: PredictionQueryResultSchema,
    PredictionQueryTag: PredictionQueryTagSchema,
    PredictionQueryToken: PredictionQueryTokenSchema,
    Project: ProjectSchema,
    ProjectExport: ProjectExportSchema,
    ProjectSettings: ProjectSettingsSchema,
    Region: RegionSchema,
    RegionProposal: RegionProposalSchema,
    StoredImagePrediction: StoredImagePredictionSchema,
    StoredSuggestedTagAndRegion: StoredSuggestedTagAndRegionSchema,
    SuggestedTagAndRegion: SuggestedTagAndRegionSchema,
    SuggestedTagAndRegionQuery: SuggestedTagAndRegionQuerySchema,
    SuggestedTagAndRegionQueryToken: SuggestedTagAndRegionQueryTokenSchema,
    Tag: TagSchema,
    TagFilter: TagFilterSchema,
    TagPerformance: TagPerformanceSchema,
    TrainingParameters: TrainingParametersSchema,
  })
  .get('/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: ProjectsModel.GetProjectsResponse200, default: 'CustomVisionError' },
    detail: { tags: ['ProjectApi'], summary: 'Get your projects.', operationId: 'GetProjects' },
  })
  .post('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.CreateProjectQuery,
    response: { 200: 'Project', default: 'CustomVisionError' },
    detail: { tags: ['ProjectApi'], summary: 'Create a project.', operationId: 'CreateProject' },
  })
  .post('/projects/import', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.ImportProjectQuery,
    response: { 200: 'Project', default: 'CustomVisionError' },
    detail: { tags: ['ProjectApi'], summary: 'Imports a project.', operationId: 'ImportProject' },
  })
  .get('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetProjectParams,
    response: { 200: 'Project', default: 'CustomVisionError' },
    detail: { tags: ['ProjectApi'], summary: 'Get a specific project.', operationId: 'GetProject' },
  })
  .delete('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteProjectParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Delete a specific project.',
      operationId: 'DeleteProject',
    },
  })
  .patch('/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdateProjectParams,
    body: 'Project',
    response: { 200: 'Project', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Update a specific project.',
      operationId: 'UpdateProject',
    },
  })
  .get('/projects/:projectId/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ExportProjectParams,
    response: { 200: 'ProjectExport', default: 'CustomVisionError' },
    detail: { tags: ['ProjectApi'], summary: 'Exports a project.', operationId: 'ExportProject' },
  })
  .post('/projects/:projectId/images', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImagesFromDataParams,
    query: ProjectsModel.CreateImagesFromDataQuery,
    body: ProjectsModel.CreateImagesFromDataBody,
    response: { 200: 'ImageCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Add the provided images to the set of training images.',
      description:
        'This API accepts body content as multipart/form-data and application/octet-stream. When using multipart\r\nmultiple image files can be sent at once, with a maximum of 64 files',
      operationId: 'CreateImagesFromData',
    },
  })
  .delete('/projects/:projectId/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteImagesParams,
    query: ProjectsModel.DeleteImagesQuery,
    response: { 202: t.Void(), 204: t.Void(), default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Delete images from the set of training images.',
      operationId: 'DeleteImages',
    },
  })
  .post('/projects/:projectId/images/files', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImagesFromFilesParams,
    body: 'ImageFileCreateBatch',
    response: { 200: 'ImageCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Add the provided batch of images to the set of training images.',
      description:
        'This API accepts a batch of files, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromFiles',
    },
  })
  .get('/projects/:projectId/images/id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetImagesByIdsParams,
    query: ProjectsModel.GetImagesByIdsQuery,
    response: { 200: ProjectsModel.GetImagesByIdsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Get images by id for a given project iteration.',
      description:
        'This API will return a set of Images for the specified tags and optionally iteration. If no iteration is specified the\r\ncurrent workspace is used.',
      operationId: 'GetImagesByIds',
    },
  })
  .post('/projects/:projectId/images/predictions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImagesFromPredictionsParams,
    body: 'ImageIdCreateBatch',
    response: { 200: 'ImageCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Add the specified predicted images to the set of training images.',
      description:
        'This API creates a batch of images from predicted images specified. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromPredictions',
    },
  })
  .post('/projects/:projectId/images/regions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImageRegionsParams,
    body: 'ImageRegionCreateBatch',
    response: { 200: 'ImageRegionCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Create a set of image regions.',
      description:
        'This API accepts a batch of image regions, and optionally tags, to update existing images with region information.\r\nThere is a limit of 64 entries in the batch.',
      operationId: 'CreateImageRegions',
    },
  })
  .delete('/projects/:projectId/images/regions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteImageRegionsParams,
    query: ProjectsModel.DeleteImageRegionsQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ImageApi'],
      summary: 'Delete a set of image regions.',
      operationId: 'DeleteImageRegions',
    },
  })
  .post('/projects/:projectId/images/suggested', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.QuerySuggestedImagesParams,
    query: ProjectsModel.QuerySuggestedImagesQuery,
    body: 'SuggestedTagAndRegionQueryToken',
    response: { 200: 'SuggestedTagAndRegionQuery', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary:
        'Get untagged images whose suggested tags match given tags. Returns empty array if no images are found.',
      description:
        'This API will fetch untagged images filtered by suggested tags Ids. It returns an empty array if no images are found.',
      operationId: 'QuerySuggestedImages',
    },
  })
  .post('/projects/:projectId/images/suggested/count', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.QuerySuggestedImageCountParams,
    query: ProjectsModel.QuerySuggestedImageCountQuery,
    body: 'TagFilter',
    response: {
      200: ProjectsModel.QuerySuggestedImageCountResponse200,
      default: 'CustomVisionError',
    },
    detail: {
      tags: ['ImageApi'],
      summary:
        'Get count of images whose suggested tags match given tags and their probabilities are greater than or equal to the given threshold. Returns count as 0 if none found.',
      description:
        'This API takes in tagIds to get count of untagged images per suggested tags for a given threshold.',
      operationId: 'QuerySuggestedImageCount',
    },
  })
  .get('/projects/:projectId/images/tagged', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetTaggedImagesParams,
    query: ProjectsModel.GetTaggedImagesQuery,
    response: { 200: ProjectsModel.GetTaggedImagesResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Get tagged images for a given project iteration.',
      description:
        'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetTaggedImages',
    },
  })
  .get('/projects/:projectId/images/tagged/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetTaggedImageCountParams,
    query: ProjectsModel.GetTaggedImageCountQuery,
    response: { 200: ProjectsModel.GetTaggedImageCountResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Gets the number of images tagged with the provided {tagIds}.',
      description:
        'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetTaggedImageCount',
    },
  })
  .post('/projects/:projectId/images/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImageTagsParams,
    body: 'ImageTagCreateBatch',
    response: { 200: 'ImageTagCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Associate a set of images with a set of tags.',
      operationId: 'CreateImageTags',
    },
  })
  .delete('/projects/:projectId/images/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteImageTagsParams,
    query: ProjectsModel.DeleteImageTagsQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ImageApi'],
      summary: 'Remove a set of tags from a set of images.',
      operationId: 'DeleteImageTags',
    },
  })
  .get('/projects/:projectId/images/untagged', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetUntaggedImagesParams,
    query: ProjectsModel.GetUntaggedImagesQuery,
    response: { 200: ProjectsModel.GetUntaggedImagesResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Get untagged images for a given project iteration.',
      description:
        'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.',
      operationId: 'GetUntaggedImages',
    },
  })
  .get('/projects/:projectId/images/untagged/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetUntaggedImageCountParams,
    query: ProjectsModel.GetUntaggedImageCountQuery,
    response: { 200: ProjectsModel.GetUntaggedImageCountResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Gets the number of untagged images.',
      description:
        'This API returns the images which have no tags for a given project and optionally an iteration. If no iteration is specified the\r\ncurrent workspace is used.',
      operationId: 'GetUntaggedImageCount',
    },
  })
  .post('/projects/:projectId/images/urls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateImagesFromUrlsParams,
    body: 'ImageUrlCreateBatch',
    response: { 200: 'ImageCreateSummary', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageApi'],
      summary: 'Add the provided images urls to the set of training images.',
      description:
        'This API accepts a batch of urls, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromUrls',
    },
  })
  .post('/projects/:projectId/images/:imageId/regionproposals', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetImageRegionProposalsParams,
    response: { 200: 'ImageRegionProposal', default: 'CustomVisionError' },
    detail: {
      tags: ['ImageRegionProposalApi'],
      summary: 'Get region proposals for an image. Returns empty array if no proposals are found.',
      description:
        'This API will get region proposals for an image along with confidences for the region. It returns an empty array if no proposals are found.',
      operationId: 'GetImageRegionProposals',
    },
  })
  .get('/projects/:projectId/iterations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetIterationsParams,
    response: { 200: ProjectsModel.GetIterationsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Get iterations for the project.',
      operationId: 'GetIterations',
    },
  })
  .get('/projects/:projectId/iterations/:iterationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetIterationParams,
    response: { 200: 'Iteration', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Get a specific iteration.',
      operationId: 'GetIteration',
    },
  })
  .delete('/projects/:projectId/iterations/:iterationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteIterationParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Delete a specific iteration of a project.',
      operationId: 'DeleteIteration',
    },
  })
  .patch('/projects/:projectId/iterations/:iterationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdateIterationParams,
    body: 'Iteration',
    response: { 200: 'Iteration', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Update a specific iteration.',
      operationId: 'UpdateIteration',
    },
  })
  .get('/projects/:projectId/iterations/:iterationId/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetExportsParams,
    response: { 200: ProjectsModel.GetExportsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Get the list of exports for a specific iteration.',
      operationId: 'GetExports',
    },
  })
  .post('/projects/:projectId/iterations/:iterationId/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ExportIterationParams,
    query: ProjectsModel.ExportIterationQuery,
    response: { 200: 'Export', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Export a trained iteration.',
      operationId: 'ExportIteration',
    },
  })
  .get('/projects/:projectId/iterations/:iterationId/performance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetIterationPerformanceParams,
    query: ProjectsModel.GetIterationPerformanceQuery,
    response: { 200: 'IterationPerformance', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Get detailed performance information about an iteration.',
      operationId: 'GetIterationPerformance',
    },
  })
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.GetImagePerformancesParams,
      query: ProjectsModel.GetImagePerformancesQuery,
      response: {
        200: ProjectsModel.GetImagePerformancesResponse200,
        default: 'CustomVisionError',
      },
      detail: {
        tags: ['ProjectApi'],
        summary: 'Get image with its prediction for a given project iteration.',
        description:
          'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
        operationId: 'GetImagePerformances',
      },
    },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images/count',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.GetImagePerformanceCountParams,
      query: ProjectsModel.GetImagePerformanceCountQuery,
      response: {
        200: ProjectsModel.GetImagePerformanceCountResponse200,
        default: 'CustomVisionError',
      },
      detail: {
        tags: ['ProjectApi'],
        summary:
          'Gets the number of images tagged with the provided {tagIds} that have prediction results from\r\ntraining for the provided iteration {iterationId}.',
        description:
          'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
        operationId: 'GetImagePerformanceCount',
      },
    },
  )
  .post('/projects/:projectId/iterations/:iterationId/publish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.PublishIterationParams,
    query: ProjectsModel.PublishIterationQuery,
    response: { 200: ProjectsModel.PublishIterationResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Publish a specific iteration.',
      operationId: 'PublishIteration',
    },
  })
  .delete('/projects/:projectId/iterations/:iterationId/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UnpublishIterationParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Unpublish a specific iteration.',
      operationId: 'UnpublishIteration',
    },
  })
  .delete('/projects/:projectId/predictions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeletePredictionParams,
    query: ProjectsModel.DeletePredictionQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['PredictionsApi'],
      summary: 'Delete a set of predicted images and their associated prediction results.',
      operationId: 'DeletePrediction',
    },
  })
  .post('/projects/:projectId/predictions/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.QueryPredictionsParams,
    body: 'PredictionQueryToken',
    response: { 200: 'PredictionQueryResult', default: 'CustomVisionError' },
    detail: {
      tags: ['PredictionsApi'],
      summary: 'Get images that were sent to your prediction endpoint.',
      operationId: 'QueryPredictions',
    },
  })
  .post('/projects/:projectId/quicktest/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.QuickTestImageParams,
    query: ProjectsModel.QuickTestImageQuery,
    body: ProjectsModel.QuickTestImageBody,
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['PredictionsApi'],
      summary: 'Quick test an image.',
      operationId: 'QuickTestImage',
    },
  })
  .post('/projects/:projectId/quicktest/url', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.QuickTestImageUrlParams,
    query: ProjectsModel.QuickTestImageUrlQuery,
    body: 'ImageUrl',
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['PredictionsApi'],
      summary: 'Quick test an image url.',
      operationId: 'QuickTestImageUrl',
    },
  })
  .get('/projects/:projectId/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetTagsParams,
    query: ProjectsModel.GetTagsQuery,
    response: { 200: ProjectsModel.GetTagsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['TagsApi'],
      summary: 'Get the tags for a given project and iteration.',
      operationId: 'GetTags',
    },
  })
  .post('/projects/:projectId/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreateTagParams,
    query: ProjectsModel.CreateTagQuery,
    response: { 200: 'Tag', default: 'CustomVisionError' },
    detail: {
      tags: ['TagsApi'],
      summary: 'Create a tag for the project.',
      operationId: 'CreateTag',
    },
  })
  .get('/projects/:projectId/tags/:tagId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetTagParams,
    query: ProjectsModel.GetTagQuery,
    response: { 200: 'Tag', default: 'CustomVisionError' },
    detail: {
      tags: ['TagsApi'],
      summary: 'Get information about a specific tag.',
      operationId: 'GetTag',
    },
  })
  .delete('/projects/:projectId/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteTagParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['TagsApi'],
      summary: 'Delete a tag from the project.',
      operationId: 'DeleteTag',
    },
  })
  .patch('/projects/:projectId/tags/:tagId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdateTagParams,
    body: 'Tag',
    response: { 200: 'Tag', default: 'CustomVisionError' },
    detail: { tags: ['TagsApi'], summary: 'Update a tag.', operationId: 'UpdateTag' },
  })
  .post('/projects/:projectId/tagsandregions/suggestions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.SuggestTagsAndRegionsParams,
    query: ProjectsModel.SuggestTagsAndRegionsQuery,
    response: { 200: ProjectsModel.SuggestTagsAndRegionsResponse200, default: 'CustomVisionError' },
    detail: {
      tags: ['SuggestTagsAndRegionsApi'],
      summary:
        'Suggest tags and regions for an array/batch of untagged images. Returns empty array if no tags are found.',
      description:
        'This API will get suggested tags and regions for an array/batch of untagged images along with confidences for the tags. It returns an empty array if no tags are found.\r\nThere is a limit of 64 images in the batch.',
      operationId: 'SuggestTagsAndRegions',
    },
  })
  .post('/projects/:projectId/train', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.TrainProjectParams,
    query: ProjectsModel.TrainProjectQuery,
    body: 'TrainingParameters',
    response: { 200: 'Iteration', default: 'CustomVisionError' },
    detail: {
      tags: ['ProjectApi'],
      summary: 'Queues project for training.',
      operationId: 'TrainProject',
    },
  })
