import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkCredentialRequestSchema,
  ErrorSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardRegistrationSchema,
  SimpleSIMCardSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  postActionsBulkTelephonyCredentials: t.procedure
    .input(BulkCredentialRequestSchema)
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsBulkTelephonyCredentials: t.procedure
    .input(type({ 'filter[tag]': 'string' }))
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionsBulkTelephonyCredentials: t.procedure
    .input(
      type({
        'filter[tag]': 'string',
        'amount?': type('number.integer').describe(
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
        ),
        connection_id: type('string').describe(
          'Identifies the connection this credential is associated with.',
        ),
        'name?': type('string').describe('A default name for all credentials.'),
        tag: type('string').describe(
          'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsNetworkPreferencesSimCards: t.procedure
    .input(
      type({
        'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesRequestSchema,
        'sim_card_ids?': 'string.uuid[]',
      }),
    )
    .output(
      type({
        'data?': type(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
          .array()
          .describe('Multi requested SIM cards network preferences.'),
        'errors?': type(ErrorSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsRegisterSimCards: t.procedure
    .input(SIMCardRegistrationSchema)
    .output(
      type({
        'data?': type(SimpleSIMCardSchema).array().describe('Successfully registered SIM cards.'),
        'errors?': type(ErrorSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsActionTelephonyCredentials: t.procedure
    .input(type({ action: "'activate' | 'deactivate'", 'filter[tag]': 'string' }))
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
