import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsUsersRouter = t.router({
  postDocumentsUsers: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('If set, will filter the results by user name.'),
        'userId?': type('string.uuid').describe(
          'If set, will filter the results to a specific user.',
        ),
      }),
    )
    .output(
      type({
        'data?': type(UserSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
