import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsAddUserRouter = t.router({
  postDocumentsAddUser: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        userId: 'string.uuid',
        'permission?': PermissionSchema,
        'owner?': type('boolean').describe(
          'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
