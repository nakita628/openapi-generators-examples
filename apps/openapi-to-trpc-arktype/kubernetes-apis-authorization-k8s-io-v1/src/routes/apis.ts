import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAuthorizationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews: t.procedure
    .input(
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        namespace: 'string',
        'pretty?': 'string',
      }),
    )
    .output(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectaccessreviews: t.procedure
    .input(
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'pretty?': 'string',
      }),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Selfsubjectrulesreviews: t.procedure
    .input(
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'pretty?': 'string',
      }),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAuthorizationK8sIoV1Subjectaccessreviews: t.procedure
    .input(
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'pretty?': 'string',
      }),
    )
    .output(IoK8sApiAuthorizationV1SubjectAccessReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
