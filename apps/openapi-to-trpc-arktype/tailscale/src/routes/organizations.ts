import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOrganizationTailnetResponseSchema,
  ListOrganizationTailnetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationTailnets: t.procedure
    .input(
      type({
        organization: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(ListOrganizationTailnetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationTailnets: t.procedure
    .input(
      type({
        organization: 'string',
        displayName: type('string').describe(
          'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
        ),
      }),
    )
    .output(CreateOrganizationTailnetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
