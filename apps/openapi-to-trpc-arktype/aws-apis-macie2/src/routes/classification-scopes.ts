import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetClassificationScopeResponseSchema,
  ListClassificationScopesResponseSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  UpdateClassificationScopeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationScopesRouter = t.router({
  getClassificationScopesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetClassificationScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClassificationScopesId: t.procedure
    .input(
      type({
        id: 'string',
        's3?': type({
          'excludes?': type(S3ClassificationScopeExclusionUpdateSchema).and(
            type('unknown').describe('The names of the S3 buckets to add or remove from the list.'),
          ),
        }).describe(
          'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
        ),
      }),
    )
    .output(UpdateClassificationScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationScopes: t.procedure
    .input(type({ 'name?': 'string', 'nextToken?': 'string' }))
    .output(ListClassificationScopesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
