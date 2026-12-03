import { initTRPC } from '@trpc/server'
import { XAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateRouter } from './x-amz-target-service-quotas-v20190624-associate-service-quota-template'
import { XAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateRouter } from './x-amz-target-service-quotas-v20190624-delete-service-quota-increase-request-from-template'
import { XAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateRouter } from './x-amz-target-service-quotas-v20190624-disassociate-service-quota-template'
import { XAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaRouter } from './x-amz-target-service-quotas-v20190624-get-aws-default-service-quota'
import { XAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateRouter } from './x-amz-target-service-quotas-v20190624-get-association-for-service-quota-template'
import { XAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeRouter } from './x-amz-target-service-quotas-v20190624-get-requested-service-quota-change'
import { XAmzTargetServiceQuotasV20190624GetServiceQuotaRouter } from './x-amz-target-service-quotas-v20190624-get-service-quota'
import { XAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateRouter } from './x-amz-target-service-quotas-v20190624-get-service-quota-increase-request-from-template'
import { XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasRouter } from './x-amz-target-service-quotas-v20190624-list-aws-default-service-quotas'
import { XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryRouter } from './x-amz-target-service-quotas-v20190624-list-requested-service-quota-change-history'
import { XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaRouter } from './x-amz-target-service-quotas-v20190624-list-requested-service-quota-change-history-by-quota'
import { XAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateRouter } from './x-amz-target-service-quotas-v20190624-list-service-quota-increase-requests-in-template'
import { XAmzTargetServiceQuotasV20190624ListServiceQuotasRouter } from './x-amz-target-service-quotas-v20190624-list-service-quotas'
import { XAmzTargetServiceQuotasV20190624ListServicesRouter } from './x-amz-target-service-quotas-v20190624-list-services'
import { XAmzTargetServiceQuotasV20190624ListTagsForResourceRouter } from './x-amz-target-service-quotas-v20190624-list-tags-for-resource'
import { XAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateRouter } from './x-amz-target-service-quotas-v20190624-put-service-quota-increase-request-into-template'
import { XAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseRouter } from './x-amz-target-service-quotas-v20190624-request-service-quota-increase'
import { XAmzTargetServiceQuotasV20190624TagResourceRouter } from './x-amz-target-service-quotas-v20190624-tag-resource'
import { XAmzTargetServiceQuotasV20190624UntagResourceRouter } from './x-amz-target-service-quotas-v20190624-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate:
    XAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateRouter,
  XAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate:
    XAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateRouter,
  XAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate:
    XAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateRouter,
  XAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota:
    XAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaRouter,
  XAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate:
    XAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateRouter,
  XAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange:
    XAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeRouter,
  XAmzTargetServiceQuotasV20190624GetServiceQuota:
    XAmzTargetServiceQuotasV20190624GetServiceQuotaRouter,
  XAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate:
    XAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateRouter,
  XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas:
    XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasRouter,
  XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory:
    XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryRouter,
  XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota:
    XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaRouter,
  XAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate:
    XAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateRouter,
  XAmzTargetServiceQuotasV20190624ListServiceQuotas:
    XAmzTargetServiceQuotasV20190624ListServiceQuotasRouter,
  XAmzTargetServiceQuotasV20190624ListServices: XAmzTargetServiceQuotasV20190624ListServicesRouter,
  XAmzTargetServiceQuotasV20190624ListTagsForResource:
    XAmzTargetServiceQuotasV20190624ListTagsForResourceRouter,
  XAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate:
    XAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateRouter,
  XAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease:
    XAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseRouter,
  XAmzTargetServiceQuotasV20190624TagResource: XAmzTargetServiceQuotasV20190624TagResourceRouter,
  XAmzTargetServiceQuotasV20190624UntagResource:
    XAmzTargetServiceQuotasV20190624UntagResourceRouter,
})
