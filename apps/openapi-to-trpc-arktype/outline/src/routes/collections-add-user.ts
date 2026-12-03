import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const collectionsAddUserRouter = t.router({
  postCollectionsAddUser: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        userId: type('string.uuid').describe('Identifier for the user to add to the collection'),
        'permission?': PermissionSchema,
        'owner?': type('boolean').describe(
          'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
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
