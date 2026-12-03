import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactsRouter = t.router({
  postXAmzTargetSSMContactsListContacts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'AliasPrefix?': type(ContactAliasSchema).and(
          type('unknown').describe(
            "Used to list only contacts who's aliases start with the specified prefix.",
          ),
        ),
        'Type?': type(ContactTypeSchema).and(
          type('unknown').describe(
            'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
          ),
        ),
      }),
    )
    .output(ListContactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
