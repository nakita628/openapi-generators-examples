import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmailAddressVisibilitySchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  RealmExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  deleteExportRealmExportId: t.procedure
    .input(type({ export_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportRealm: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'exports?': type(RealmExportSchema)
            .array()
            .describe(
              'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportRealm: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'id?': type('number.integer').describe(
            'The ID of the data export created.\n\n**Changes**: New in Zulip 7.0 (feature level 182).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportRealmConsents: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'export_consents?': type(
            type({
              'user_id?': type('number.integer').describe('The user ID.\n'),
              'consented?': type('boolean').describe(
                'Whether the user has consented for their private data export.\n',
              ),
              'email_address_visibility?': EmailAddressVisibilitySchema,
              '+': 'reject',
            }),
          )
            .array()
            .describe(
              'An array of objects where each object contains a user ID, whether the\nuser has consented for their private data to be exported, and their\nemail visibility policy.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
