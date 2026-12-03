import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  postProjectsImportHandler,
  getProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  patchProjectsProjectIdHandler,
  getProjectsProjectIdExportHandler,
  postProjectsProjectIdImagesHandler,
  deleteProjectsProjectIdImagesHandler,
  postProjectsProjectIdImagesFilesHandler,
  getProjectsProjectIdImagesIdHandler,
  postProjectsProjectIdImagesPredictionsHandler,
  postProjectsProjectIdImagesRegionsHandler,
  deleteProjectsProjectIdImagesRegionsHandler,
  postProjectsProjectIdImagesSuggestedHandler,
  postProjectsProjectIdImagesSuggestedCountHandler,
  getProjectsProjectIdImagesTaggedHandler,
  getProjectsProjectIdImagesTaggedCountHandler,
  postProjectsProjectIdImagesTagsHandler,
  deleteProjectsProjectIdImagesTagsHandler,
  getProjectsProjectIdImagesUntaggedHandler,
  getProjectsProjectIdImagesUntaggedCountHandler,
  postProjectsProjectIdImagesUrlsHandler,
  postProjectsProjectIdImagesImageIdRegionproposalsHandler,
  getProjectsProjectIdIterationsHandler,
  getProjectsProjectIdIterationsIterationIdHandler,
  deleteProjectsProjectIdIterationsIterationIdHandler,
  patchProjectsProjectIdIterationsIterationIdHandler,
  getProjectsProjectIdIterationsIterationIdExportHandler,
  postProjectsProjectIdIterationsIterationIdExportHandler,
  getProjectsProjectIdIterationsIterationIdPerformanceHandler,
  getProjectsProjectIdIterationsIterationIdPerformanceImagesHandler,
  getProjectsProjectIdIterationsIterationIdPerformanceImagesCountHandler,
  postProjectsProjectIdIterationsIterationIdPublishHandler,
  deleteProjectsProjectIdIterationsIterationIdPublishHandler,
  deleteProjectsProjectIdPredictionsHandler,
  postProjectsProjectIdPredictionsQueryHandler,
  postProjectsProjectIdQuicktestImageHandler,
  postProjectsProjectIdQuicktestUrlHandler,
  getProjectsProjectIdTagsHandler,
  postProjectsProjectIdTagsHandler,
  getProjectsProjectIdTagsTagIdHandler,
  deleteProjectsProjectIdTagsTagIdHandler,
  patchProjectsProjectIdTagsTagIdHandler,
  postProjectsProjectIdTagsandregionsSuggestionsHandler,
  postProjectsProjectIdTrainHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/import',
    postProjectsImportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId',
    patchProjectsProjectIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/export',
    getProjectsProjectIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images',
    postProjectsProjectIdImagesHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/images',
    deleteProjectsProjectIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/files',
    postProjectsProjectIdImagesFilesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/images/id',
    getProjectsProjectIdImagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/predictions',
    postProjectsProjectIdImagesPredictionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/regions',
    postProjectsProjectIdImagesRegionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/images/regions',
    deleteProjectsProjectIdImagesRegionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/suggested',
    postProjectsProjectIdImagesSuggestedHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/suggested/count',
    postProjectsProjectIdImagesSuggestedCountHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/images/tagged',
    getProjectsProjectIdImagesTaggedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/images/tagged/count',
    getProjectsProjectIdImagesTaggedCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/tags',
    postProjectsProjectIdImagesTagsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/images/tags',
    deleteProjectsProjectIdImagesTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/images/untagged',
    getProjectsProjectIdImagesUntaggedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/images/untagged/count',
    getProjectsProjectIdImagesUntaggedCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/urls',
    postProjectsProjectIdImagesUrlsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/images/:imageId/regionproposals',
    postProjectsProjectIdImagesImageIdRegionproposalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/iterations',
    getProjectsProjectIdIterationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    getProjectsProjectIdIterationsIterationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId',
    deleteProjectsProjectIdIterationsIterationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId/iterations/:iterationId',
    patchProjectsProjectIdIterationsIterationIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/export',
    getProjectsProjectIdIterationsIterationIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/export',
    postProjectsProjectIdIterationsIterationIdExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance',
    getProjectsProjectIdIterationsIterationIdPerformanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images',
    getProjectsProjectIdIterationsIterationIdPerformanceImagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images/count',
    getProjectsProjectIdIterationsIterationIdPerformanceImagesCountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/publish',
    postProjectsProjectIdIterationsIterationIdPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    deleteProjectsProjectIdIterationsIterationIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/predictions',
    deleteProjectsProjectIdPredictionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/predictions/query',
    postProjectsProjectIdPredictionsQueryHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/quicktest/image',
    postProjectsProjectIdQuicktestImageHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/quicktest/url',
    postProjectsProjectIdQuicktestUrlHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/tags',
    getProjectsProjectIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/tags',
    postProjectsProjectIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/tags/:tagId',
    getProjectsProjectIdTagsTagIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    deleteProjectsProjectIdTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId/tags/:tagId',
    patchProjectsProjectIdTagsTagIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/tagsandregions/suggestions',
    postProjectsProjectIdTagsandregionsSuggestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/train',
    postProjectsProjectIdTrainHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
