import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  StringSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateUserRouter = t.router({
  getActionCreateUser: t.procedure
    .input(
      type({
        UserId: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        UserName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        Engine: type('string').and(/[a-zA-Z]*/),
        'Passwords?': type(type(StringSchema).array()).and(type('unknown[] >= 1')),
        AccessString: type('string').and(/.*\S.*/),
        'NoPasswordRequired?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'AuthenticationMode?': type({
          'Type?': type(InputAuthenticationTypeSchema).and(
            type('unknown').describe(
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
            ),
          ),
          'Passwords?': type(PasswordListInputSchema).and(
            type('unknown').describe(
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
            ),
          ),
        }).describe('Specifies the authentication mode to use.'),
        Action: "'CreateUser'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUser: t.procedure
    .input(type({ Action: "'CreateUser'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
