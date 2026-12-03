import { Elysia, t } from 'elysia'
import {
  BulkCredentialRequestSchema,
  CompleteOTAUpdateSchema,
  ErrorSchema,
  ErrorsSchema,
  MobileOperatorNetworkPreferencesRequestSchema,
  MobileOperatorNetworkPreferencesResponseSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  MobileOperatorNetworksPreferencesResponseSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardRegistrationSchema,
  SimpleSIMCardSchema,
} from '../../components/schemas'
import { ActionsModel } from './model'

export const actions = new Elysia()
  .model({
    BulkCredentialRequest: BulkCredentialRequestSchema,
    CompleteOTAUpdate: CompleteOTAUpdateSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MobileOperatorNetworkPreferencesRequest: MobileOperatorNetworkPreferencesRequestSchema,
    MobileOperatorNetworkPreferencesResponse: MobileOperatorNetworkPreferencesResponseSchema,
    MobileOperatorNetworksPreferencesRequest: MobileOperatorNetworksPreferencesRequestSchema,
    MobileOperatorNetworksPreferencesResponse: MobileOperatorNetworksPreferencesResponseSchema,
    SIMCardNetworkPreferenceWithOTAUpdates: SIMCardNetworkPreferenceWithOTAUpdatesSchema,
    SIMCardRegistration: SIMCardRegistrationSchema,
    SimpleSIMCard: SimpleSIMCardSchema,
  })
  .post('/actions/bulk/telephony_credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkCredentialRequest',
    response: { 201: ActionsModel.CreateBulkTelephonyCredentialResponse201, 422: t.Void() },
    detail: {
      tags: ['Bulk Credentials'],
      summary: 'Creates several credentials',
      description: 'Creates several credentials in bulk.',
      operationId: 'CreateBulkTelephonyCredential',
    },
  })
  .delete('/actions/bulk/telephony_credentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionsModel.DeleteBulkTelephonyCredentialQuery,
    response: { 201: ActionsModel.DeleteBulkTelephonyCredentialResponse201, 422: t.Void() },
    detail: {
      tags: ['Bulk Credentials'],
      summary: 'Delete several credentials',
      description: 'Delete several credentials in bulk.',
      operationId: 'DeleteBulkTelephonyCredential',
    },
  })
  .patch('/actions/bulk/telephony_credentials', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ActionsModel.UpdateBulkTelephonyCredentialQuery,
    body: 'BulkCredentialRequest',
    response: { 201: ActionsModel.UpdateBulkTelephonyCredentialResponse201, 422: t.Void() },
    detail: {
      tags: ['Bulk Credentials'],
      summary: 'Update several credentials',
      description: 'Update several credentials in bulk.',
      operationId: 'UpdateBulkTelephonyCredential',
    },
  })
  .put('/actions/network_preferences/sim_cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: ActionsModel.BulkSIMCardNetworkPreferencesBody,
    response: { 202: ActionsModel.BulkSIMCardNetworkPreferencesResponse202, 422: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Bulk Network Preferences for SIM cards',
      description:
        'This API allows dispatching the same operation described for the PUT sim_cards/:sim_card_id/network_preferences API for multiple SIM cards at once.<br/><br/>\nAlthough, a SIM card network preference may fail individually under any validation triggered as a consequence of its state. For example, a SIM can\'t have an in-progress OTA update for applying a Network Preference, so they\'ll fail when requested in this API. In that scenario, the specific error will be present in the response along with the successful definitions in the "errors" response node.\n',
      operationId: 'BulkSIMCardNetworkPreferences',
    },
  })
  .post('/actions/register/sim_cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SIMCardRegistration',
    response: { 202: ActionsModel.SimCardRegisterResponse202 },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Register SIM cards',
      description:
        "Register the SIM cards associated with the provided registration codes to the current user's account.<br/><br/>\nIf <code>sim_card_group_id</code> is provided, the SIM cards will be associated with that group. Otherwise, the default group for the current user will be used.<br/><br/>\n",
      operationId: 'SimCardRegister',
    },
  })
  .post('/actions/:action/telephony_credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.BulkCredentialActionParams,
    query: ActionsModel.BulkCredentialActionQuery,
    response: {
      200: ActionsModel.BulkCredentialActionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Bulk Credentials'],
      summary:
        'Perform activate or deactivate action on all credentials filtered by the provided tag.',
      description:
        'Perform activate or deactivate action on all credentials filtered by the provided tag. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      operationId: 'BulkCredentialAction',
    },
  })
