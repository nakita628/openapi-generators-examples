import { Hono } from 'hono'
import {
  patchWorkloadsWorkloadIdAssociateLensesHandler,
  postWorkloadsWorkloadIdMilestonesHandler,
  postWorkloadsHandler,
  getWorkloadsWorkloadIdSharesHandler,
  postWorkloadsWorkloadIdSharesHandler,
  deleteWorkloadsWorkloadIdClientRequestTokenHandler,
  deleteWorkloadsWorkloadIdSharesShareIdClientRequestTokenHandler,
  patchWorkloadsWorkloadIdDisassociateLensesHandler,
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler,
  patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler,
  getWorkloadsWorkloadIdLensReviewsLensAliasHandler,
  patchWorkloadsWorkloadIdLensReviewsLensAliasHandler,
  getWorkloadsWorkloadIdLensReviewsLensAliasReportHandler,
  getWorkloadsWorkloadIdMilestonesMilestoneNumberHandler,
  getWorkloadsWorkloadIdHandler,
  patchWorkloadsWorkloadIdHandler,
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersHandler,
  postWorkloadsWorkloadIdChecksHandler,
  postWorkloadsWorkloadIdCheckSummariesHandler,
  getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsHandler,
  getWorkloadsWorkloadIdLensReviewsHandler,
  postWorkloadsWorkloadIdMilestonesSummariesHandler,
  patchWorkloadsWorkloadIdSharesShareIdHandler,
  putWorkloadsWorkloadIdLensReviewsLensAliasUpgradeHandler,
} from '../routes'

export const workloadsHandler = new Hono()
  .patch(
    '/workloads/:WorkloadId/associateLenses',
    patchWorkloadsWorkloadIdAssociateLensesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workloads/:WorkloadId/milestones',
    postWorkloadsWorkloadIdMilestonesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workloads',
    postWorkloadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId/shares',
    getWorkloadsWorkloadIdSharesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workloads/:WorkloadId/shares',
    postWorkloadsWorkloadIdSharesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workloads/:WorkloadId#ClientRequestToken',
    deleteWorkloadsWorkloadIdClientRequestTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workloads/:WorkloadId/shares/:ShareId#ClientRequestToken',
    deleteWorkloadsWorkloadIdSharesShareIdClientRequestTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/workloads/:WorkloadId/disassociateLenses',
    patchWorkloadsWorkloadIdDisassociateLensesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    getWorkloadsWorkloadIdLensReviewsLensAliasHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    patchWorkloadsWorkloadIdLensReviewsLensAliasHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/report',
    getWorkloadsWorkloadIdLensReviewsLensAliasReportHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workloads/:WorkloadId/milestones/:MilestoneNumber',
    getWorkloadsWorkloadIdMilestonesMilestoneNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId',
    getWorkloadsWorkloadIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workloads/:WorkloadId',
    patchWorkloadsWorkloadIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers',
    getWorkloadsWorkloadIdLensReviewsLensAliasAnswersHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workloads/:WorkloadId/checks',
    postWorkloadsWorkloadIdChecksHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workloads/:WorkloadId/checkSummaries',
    postWorkloadsWorkloadIdCheckSummariesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/improvements',
    getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workloads/:WorkloadId/lensReviews',
    getWorkloadsWorkloadIdLensReviewsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workloads/:WorkloadId/milestonesSummaries',
    postWorkloadsWorkloadIdMilestonesSummariesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/workloads/:WorkloadId/shares/:ShareId',
    patchWorkloadsWorkloadIdSharesShareIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/upgrade',
    putWorkloadsWorkloadIdLensReviewsLensAliasUpgradeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
