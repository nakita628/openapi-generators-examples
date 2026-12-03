import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../components'

const t = initTRPC.create()

export const jwtRouter = t.router({
  postJwtFetchApiKey: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          api_key: type('string').describe(
            'The API key that can be used to authenticate as the requested user.\n',
          ),
          email: type('string').describe('The email address of the user who owns the API key.\n'),
          'user?': type(UserBaseSchema)
            .and(
              type({
                'user_id?': 'unknown',
                'delivery_email?': 'unknown | null',
                'email?': 'unknown',
                'full_name?': 'unknown',
                'date_joined?': 'unknown',
                'is_active?': 'unknown',
                'is_owner?': 'unknown',
                'is_admin?': 'unknown',
                'is_guest?': 'unknown',
                'is_bot?': 'unknown',
                'bot_type?': 'unknown | null',
                'bot_owner_id?': 'unknown | null',
                'role?': 'unknown',
                'timezone?': 'unknown',
                'avatar_url?': 'unknown | null',
                'avatar_version?': 'unknown',
                'is_imported_stub?': 'unknown',
                '+': 'reject',
              }),
            )
            .describe(
              'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
