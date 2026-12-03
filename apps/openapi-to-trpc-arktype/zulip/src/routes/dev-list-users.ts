import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const devListUsersRouter = t.router({
  getDevListUsers: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'direct_admins?': type(
            type({
              'email?': type('string').describe('The email of the dev admin user.\n'),
              'realm_url?': type('string').describe(
                "The URL of the dev admin user's organization.\n",
              ),
              '+': 'reject',
            }),
          )
            .array()
            .describe('A list of administrators in the development server.\n'),
          'direct_users?': type(
            type({
              'email?': type('string').describe('The email of the dev user.\n'),
              'realm_url?': type('string').describe("The URL of the dev user's organization.\n"),
              '+': 'reject',
            }),
          )
            .array()
            .describe('A list of non-admin users in the development server.\n'),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
