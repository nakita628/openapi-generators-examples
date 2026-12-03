import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanTypeSchema,
  FiltersListTypeSchema,
  ListSecretsResponseSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerListSecretsRouter = t.router({
  postXAmzTargetSecretsmanagerListSecrets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'IncludePlannedDeletion?': type(BooleanTypeSchema).and(
          type('unknown').describe(
            "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
          ),
        ),
        'Filters?': type(FiltersListTypeSchema).and(
          type('unknown').describe('The filters to apply to the list of secrets.'),
        ),
        'SortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe('Secrets are listed by <code>CreatedDate</code>. '),
        ),
      }),
    )
    .output(ListSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
