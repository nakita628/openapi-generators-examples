import { initTRPC } from '@trpc/server'
import { XAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestRouter } from './x-amz-target-m-turk-requester-service-v20170117-accept-qualification-request'
import { XAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentRouter } from './x-amz-target-m-turk-requester-service-v20170117-approve-assignment'
import { XAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerRouter } from './x-amz-target-m-turk-requester-service-v20170117-associate-qualification-with-worker'
import { XAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-additional-assignments-for-hit'
import { XAmzTargetMTurkRequesterServiceV20170117CreateHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-hit'
import { XAmzTargetMTurkRequesterServiceV20170117CreateHITTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-hit-type'
import { XAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-hit-with-hit-type'
import { XAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-qualification-type'
import { XAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockRouter } from './x-amz-target-m-turk-requester-service-v20170117-create-worker-block'
import { XAmzTargetMTurkRequesterServiceV20170117DeleteHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-delete-hit'
import { XAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-delete-qualification-type'
import { XAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockRouter } from './x-amz-target-m-turk-requester-service-v20170117-delete-worker-block'
import { XAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerRouter } from './x-amz-target-m-turk-requester-service-v20170117-disassociate-qualification-from-worker'
import { XAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-account-balance'
import { XAmzTargetMTurkRequesterServiceV20170117GetAssignmentRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-assignment'
import { XAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-file-upload-url'
import { XAmzTargetMTurkRequesterServiceV20170117GetHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-hit'
import { XAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-qualification-score'
import { XAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-get-qualification-type'
import { XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-assignments-for-hit'
import { XAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-bonus-payments'
import { XAmzTargetMTurkRequesterServiceV20170117ListHITsRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-hi-ts'
import { XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-hi-ts-for-qualification-type'
import { XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-qualification-requests'
import { XAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-qualification-types'
import { XAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-review-policy-results-for-hit'
import { XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-reviewable-hi-ts'
import { XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-worker-blocks'
import { XAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-list-workers-with-qualification-type'
import { XAmzTargetMTurkRequesterServiceV20170117NotifyWorkersRouter } from './x-amz-target-m-turk-requester-service-v20170117-notify-workers'
import { XAmzTargetMTurkRequesterServiceV20170117RejectAssignmentRouter } from './x-amz-target-m-turk-requester-service-v20170117-reject-assignment'
import { XAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestRouter } from './x-amz-target-m-turk-requester-service-v20170117-reject-qualification-request'
import { XAmzTargetMTurkRequesterServiceV20170117SendBonusRouter } from './x-amz-target-m-turk-requester-service-v20170117-send-bonus'
import { XAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationRouter } from './x-amz-target-m-turk-requester-service-v20170117-send-test-event-notification'
import { XAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-update-expiration-for-hit'
import { XAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusRouter } from './x-amz-target-m-turk-requester-service-v20170117-update-hit-review-status'
import { XAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITRouter } from './x-amz-target-m-turk-requester-service-v20170117-update-hit-type-of-hit'
import { XAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsRouter } from './x-amz-target-m-turk-requester-service-v20170117-update-notification-settings'
import { XAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeRouter } from './x-amz-target-m-turk-requester-service-v20170117-update-qualification-type'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest:
    XAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestRouter,
  XAmzTargetMTurkRequesterServiceV20170117ApproveAssignment:
    XAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentRouter,
  XAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker:
    XAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT:
    XAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateHIT:
    XAmzTargetMTurkRequesterServiceV20170117CreateHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateHITType:
    XAmzTargetMTurkRequesterServiceV20170117CreateHITTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType:
    XAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock:
    XAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockRouter,
  XAmzTargetMTurkRequesterServiceV20170117DeleteHIT:
    XAmzTargetMTurkRequesterServiceV20170117DeleteHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock:
    XAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockRouter,
  XAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker:
    XAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetAccountBalance:
    XAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetAssignment:
    XAmzTargetMTurkRequesterServiceV20170117GetAssignmentRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL:
    XAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetHIT:
    XAmzTargetMTurkRequesterServiceV20170117GetHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetQualificationScore:
    XAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreRouter,
  XAmzTargetMTurkRequesterServiceV20170117GetQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT:
    XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListBonusPayments:
    XAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListHITs:
    XAmzTargetMTurkRequesterServiceV20170117ListHITsRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests:
    XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes:
    XAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT:
    XAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs:
    XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks:
    XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter,
  XAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeRouter,
  XAmzTargetMTurkRequesterServiceV20170117NotifyWorkers:
    XAmzTargetMTurkRequesterServiceV20170117NotifyWorkersRouter,
  XAmzTargetMTurkRequesterServiceV20170117RejectAssignment:
    XAmzTargetMTurkRequesterServiceV20170117RejectAssignmentRouter,
  XAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest:
    XAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestRouter,
  XAmzTargetMTurkRequesterServiceV20170117SendBonus:
    XAmzTargetMTurkRequesterServiceV20170117SendBonusRouter,
  XAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification:
    XAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationRouter,
  XAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT:
    XAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus:
    XAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusRouter,
  XAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT:
    XAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITRouter,
  XAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings:
    XAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsRouter,
  XAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType:
    XAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeRouter,
})
