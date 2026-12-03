import { initTRPC } from '@trpc/server'
import { OperationCancelJobActionCancelJobRouter } from './operation-cancel-job-action-cancel-job'
import { OperationCreateJobActionCreateJobRouter } from './operation-create-job-action-create-job'
import { OperationGetShippingLabelActionGetShippingLabelRouter } from './operation-get-shipping-label-action-get-shipping-label'
import { OperationGetStatusActionGetStatusRouter } from './operation-get-status-action-get-status'
import { OperationListJobsActionListJobsRouter } from './operation-list-jobs-action-list-jobs'
import { OperationUpdateJobActionUpdateJobRouter } from './operation-update-job-action-update-job'

const t = initTRPC.create()

export const appRouter = t.router({
  OperationCancelJobActionCancelJob: OperationCancelJobActionCancelJobRouter,
  OperationCreateJobActionCreateJob: OperationCreateJobActionCreateJobRouter,
  OperationGetShippingLabelActionGetShippingLabel:
    OperationGetShippingLabelActionGetShippingLabelRouter,
  OperationGetStatusActionGetStatus: OperationGetStatusActionGetStatusRouter,
  OperationListJobsActionListJobs: OperationListJobsActionListJobsRouter,
  OperationUpdateJobActionUpdateJob: OperationUpdateJobActionUpdateJobRouter,
})
