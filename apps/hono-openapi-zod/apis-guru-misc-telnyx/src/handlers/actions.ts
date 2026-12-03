import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BulkCredentialRequestSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardRegistrationSchema,
  BulkCredentialResponseResponse,
  BulkSIMCardNetworkPreferenceResponseResponse,
  RegisterSimCardsResponseResponse,
  UnprocessableEntityResponse,
} from '../components'

export const actionsHandler = new Hono()
  .post(
    '/actions/bulk/telephony_credentials',
    describeRoute({
      description: 'Creates several credentials in bulk.',
      operationId: 'CreateBulkTelephonyCredential',
      responses: { '201': BulkCredentialResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates several credentials',
      tags: ['Bulk Credentials'],
    }),
    validator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/bulk/telephony_credentials',
    describeRoute({
      description: 'Delete several credentials in bulk.',
      operationId: 'DeleteBulkTelephonyCredential',
      responses: { '201': BulkCredentialResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Delete several credentials',
      tags: ['Bulk Credentials'],
    }),
    validator('query', z.object({ 'filter[tag]': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    describeRoute({
      description: 'Update several credentials in bulk.',
      operationId: 'UpdateBulkTelephonyCredential',
      responses: { '201': BulkCredentialResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Update several credentials',
      tags: ['Bulk Credentials'],
    }),
    validator('query', z.object({ 'filter[tag]': z.string() })),
    validator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/network_preferences/sim_cards',
    describeRoute({
      description:
        'This API allows dispatching the same operation described for the PUT sim_cards/:sim_card_id/network_preferences API for multiple SIM cards at once.<br/><br/>\nAlthough, a SIM card network preference may fail individually under any validation triggered as a consequence of its state. For example, a SIM can\'t have an in-progress OTA update for applying a Network Preference, so they\'ll fail when requested in this API. In that scenario, the specific error will be present in the response along with the successful definitions in the "errors" response node.\n',
      operationId: 'BulkSIMCardNetworkPreferences',
      responses: {
        '202': BulkSIMCardNetworkPreferenceResponseResponse,
        '422': UnprocessableEntityResponse,
      },
      summary: 'Bulk Network Preferences for SIM cards',
      tags: ['SIM Cards'],
    }),
    validator(
      'json',
      z.object({
        mobile_operator_networks_preferences:
          MobileOperatorNetworksPreferencesRequestSchema.exactOptional(),
        sim_card_ids: z
          .array(z.uuid())
          .meta({
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/register/sim_cards',
    describeRoute({
      description:
        "Register the SIM cards associated with the provided registration codes to the current user's account.<br/><br/>\nIf <code>sim_card_group_id</code> is provided, the SIM cards will be associated with that group. Otherwise, the default group for the current user will be used.<br/><br/>\n",
      operationId: 'SimCardRegister',
      responses: { '202': RegisterSimCardsResponseResponse },
      summary: 'Register SIM cards',
      tags: ['SIM Cards'],
    }),
    validator('json', SIMCardRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:action/telephony_credentials',
    describeRoute({
      description:
        'Perform activate or deactivate action on all credentials filtered by the provided tag. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      operationId: 'BulkCredentialAction',
      responses: {
        '200': BulkCredentialResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary:
        'Perform activate or deactivate action on all credentials filtered by the provided tag.',
      tags: ['Bulk Credentials'],
    }),
    validator('param', z.object({ action: z.enum(['activate', 'deactivate']) })),
    validator('query', z.object({ 'filter[tag]': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
