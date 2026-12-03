import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountTicketSchema,
  AccountTreeResponseSchema,
  ProfileSchema,
  WebpropertySchema,
} from '../components'

const t = initTRPC.create()

export const provisioningRouter = t.router({
  postProvisioningCreateAccountTicket: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'account?': AccountSchema.describe('Account for this ticket.'),
        'id?': type('string').describe('Account ticket ID used to access the account ticket.'),
        'kind?': type('string').describe('Resource type for account ticket.'),
        'profile?': ProfileSchema.describe('View (Profile) for the account.'),
        'redirectUri?': type('string').describe(
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
        ),
        'webproperty?': WebpropertySchema.describe('Web property for the account.'),
      }),
    )
    .output(AccountTicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningCreateAccountTree: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'accountName?': 'string',
        'kind?': type('string').describe('Resource type for account ticket.'),
        'profileName?': 'string',
        'timezone?': 'string',
        'webpropertyName?': 'string',
        'websiteUrl?': 'string',
      }),
    )
    .output(AccountTreeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
