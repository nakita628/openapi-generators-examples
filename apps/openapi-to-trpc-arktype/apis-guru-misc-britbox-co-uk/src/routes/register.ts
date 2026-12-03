import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        email: 'string',
        'firstName?': 'string',
        'languageCode?': type('string').describe(
          'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
        ),
        'lastName?': 'string',
        'marketing?': type('boolean').describe(
          'Whether to receive marketing material or not. Default to true.',
        ),
        password: 'string',
        'pin?': type('string').describe('The primary account pin.'),
        'segments?': type('string[]').describe('The segments to apply to the primary profile.'),
      }),
    )
    .output(type(AccessTokenSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
