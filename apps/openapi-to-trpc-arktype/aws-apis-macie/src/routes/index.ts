import { initTRPC } from '@trpc/server'
import { XAmzTargetMacieServiceAssociateMemberAccountRouter } from './x-amz-target-macie-service-associate-member-account'
import { XAmzTargetMacieServiceAssociateS3ResourcesRouter } from './x-amz-target-macie-service-associate-s3-resources'
import { XAmzTargetMacieServiceDisassociateMemberAccountRouter } from './x-amz-target-macie-service-disassociate-member-account'
import { XAmzTargetMacieServiceDisassociateS3ResourcesRouter } from './x-amz-target-macie-service-disassociate-s3-resources'
import { XAmzTargetMacieServiceListMemberAccountsRouter } from './x-amz-target-macie-service-list-member-accounts'
import { XAmzTargetMacieServiceListS3ResourcesRouter } from './x-amz-target-macie-service-list-s3-resources'
import { XAmzTargetMacieServiceUpdateS3ResourcesRouter } from './x-amz-target-macie-service-update-s3-resources'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetMacieServiceAssociateMemberAccount: XAmzTargetMacieServiceAssociateMemberAccountRouter,
  XAmzTargetMacieServiceAssociateS3Resources: XAmzTargetMacieServiceAssociateS3ResourcesRouter,
  XAmzTargetMacieServiceDisassociateMemberAccount:
    XAmzTargetMacieServiceDisassociateMemberAccountRouter,
  XAmzTargetMacieServiceDisassociateS3Resources:
    XAmzTargetMacieServiceDisassociateS3ResourcesRouter,
  XAmzTargetMacieServiceListMemberAccounts: XAmzTargetMacieServiceListMemberAccountsRouter,
  XAmzTargetMacieServiceListS3Resources: XAmzTargetMacieServiceListS3ResourcesRouter,
  XAmzTargetMacieServiceUpdateS3Resources: XAmzTargetMacieServiceUpdateS3ResourcesRouter,
})
