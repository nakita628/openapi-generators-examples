import { Hono } from 'hono'
import {
  getV2FeaturesHandler,
  postV2FeaturesHandler,
  getV2FeaturesIdHandler,
  postV2FeaturesIdHandler,
  deleteV2FeaturesIdHandler,
  postV2FeaturesIdToggleHandler,
  postV2FeaturesIdRevertHandler,
  getV2FeatureKeysHandler,
  getV2StaleFeaturesHandler,
  getV2FeatureRevisionsHandler,
  getV2FeaturesIdRevisionsHandler,
  postV2FeaturesIdRevisionsHandler,
  getV2FeaturesIdRevisionsLatestHandler,
  getV2FeaturesIdRevisionsVersionHandler,
  getV2FeaturesIdRevisionsVersionDiffHandler,
  putV2FeaturesIdRevisionsVersionMetadataHandler,
  putV2FeaturesIdRevisionsVersionDefaultValueHandler,
  putV2FeaturesIdRevisionsVersionPrerequisitesHandler,
  putV2FeaturesIdRevisionsVersionHoldoutHandler,
  putV2FeaturesIdRevisionsVersionArchiveHandler,
  postV2FeaturesIdRevisionsVersionToggleHandler,
  postV2FeaturesIdRevisionsVersionRulesHandler,
  putV2FeaturesIdRevisionsVersionRulesRuleIdHandler,
  deleteV2FeaturesIdRevisionsVersionRulesRuleIdHandler,
  postV2FeaturesIdRevisionsVersionRulesReorderHandler,
  putV2FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler,
  deleteV2FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler,
  postV2FeaturesIdRevisionsVersionRequestReviewHandler,
  postV2FeaturesIdRevisionsVersionSchedulePublishHandler,
  postV2FeaturesIdRevisionsVersionSubmitReviewHandler,
  postV2FeaturesIdRevisionsVersionRecallReviewHandler,
  postV2FeaturesIdRevisionsVersionUndoReviewHandler,
  getV2FeaturesIdRevisionsVersionLogHandler,
  putV2FeaturesIdRevisionsVersionLogLogIdHandler,
  deleteV2FeaturesIdRevisionsVersionLogLogIdHandler,
  getV2FeaturesIdRevisionsVersionMergeStatusHandler,
  postV2FeaturesIdRevisionsVersionRebasePreviewHandler,
  postV2FeaturesIdRevisionsVersionRebaseHandler,
  postV2FeaturesIdRevisionsVersionPublishHandler,
  postV2FeaturesIdRevisionsVersionDiscardHandler,
  postV2FeaturesIdRevisionsVersionReopenHandler,
  postV2FeaturesIdRevisionsVersionRevertHandler,
  postV2DashboardsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/features',
    getV2FeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features',
    postV2FeaturesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id',
    getV2FeaturesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id',
    postV2FeaturesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/features/:id',
    deleteV2FeaturesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/toggle',
    postV2FeaturesIdToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revert',
    postV2FeaturesIdRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/feature-keys',
    getV2FeatureKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stale-features',
    getV2StaleFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/feature-revisions',
    getV2FeatureRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions',
    getV2FeaturesIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions',
    postV2FeaturesIdRevisionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions/latest',
    getV2FeaturesIdRevisionsLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions/:version',
    getV2FeaturesIdRevisionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions/:version/diff',
    getV2FeaturesIdRevisionsVersionDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/metadata',
    putV2FeaturesIdRevisionsVersionMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/default-value',
    putV2FeaturesIdRevisionsVersionDefaultValueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/prerequisites',
    putV2FeaturesIdRevisionsVersionPrerequisitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/holdout',
    putV2FeaturesIdRevisionsVersionHoldoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/archive',
    putV2FeaturesIdRevisionsVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/toggle',
    postV2FeaturesIdRevisionsVersionToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/rules',
    postV2FeaturesIdRevisionsVersionRulesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    putV2FeaturesIdRevisionsVersionRulesRuleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    deleteV2FeaturesIdRevisionsVersionRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/rules/reorder',
    postV2FeaturesIdRevisionsVersionRulesReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    putV2FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    deleteV2FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/features/:id/revisions/:version/request-review',
    postV2FeaturesIdRevisionsVersionRequestReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/schedule-publish',
    postV2FeaturesIdRevisionsVersionSchedulePublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/submit-review',
    postV2FeaturesIdRevisionsVersionSubmitReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/recall-review',
    postV2FeaturesIdRevisionsVersionRecallReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/undo-review',
    postV2FeaturesIdRevisionsVersionUndoReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions/:version/log',
    getV2FeaturesIdRevisionsVersionLogHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/features/:id/revisions/:version/log/:logId',
    putV2FeaturesIdRevisionsVersionLogLogIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/features/:id/revisions/:version/log/:logId',
    deleteV2FeaturesIdRevisionsVersionLogLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/features/:id/revisions/:version/merge-status',
    getV2FeaturesIdRevisionsVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase/preview',
    postV2FeaturesIdRevisionsVersionRebasePreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase',
    postV2FeaturesIdRevisionsVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/publish',
    postV2FeaturesIdRevisionsVersionPublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/discard',
    postV2FeaturesIdRevisionsVersionDiscardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/reopen',
    postV2FeaturesIdRevisionsVersionReopenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/features/:id/revisions/:version/revert',
    postV2FeaturesIdRevisionsVersionRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/dashboards',
    postV2DashboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
