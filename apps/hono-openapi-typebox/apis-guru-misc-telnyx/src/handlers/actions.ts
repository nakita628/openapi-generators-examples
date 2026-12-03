import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkCredentialRequestSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardRegistrationSchema,
  BulkCredentialResponseResponse,
  BulkSIMCardNetworkPreferenceResponseResponse,
  RegisterSimCardsResponseResponse,
  UnprocessableEntityResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(BulkCredentialRequestSchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ 'filter[tag]': Type.String() }))),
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
    validator('query', toStandardSchemaV1(Type.Object({ 'filter[tag]': Type.String() }))),
    validator('json', toStandardSchemaV1(BulkCredentialRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          mobile_operator_networks_preferences: Type.Optional(
            MobileOperatorNetworksPreferencesRequestSchema,
          ),
          sim_card_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              examples: [
                ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
              ],
            }),
          ),
        }),
      ),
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
    validator('json', toStandardSchemaV1(SIMCardRegistrationSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ action: Type.Union([Type.Literal('activate'), Type.Literal('deactivate')]) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'filter[tag]': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
