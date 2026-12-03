import { Elysia } from 'elysia'
import {
  CompleteOTAUpdateSchema,
  ErrorSchema,
  ErrorsSchema,
  MobileOperatorNetworkPreferencesRequestSchema,
  MobileOperatorNetworkPreferencesResponseSchema,
  MobileOperatorNetworksPreferencesResponseSchema,
  PaginationMetaSchema,
  SIMCardSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardPublicIPSchema,
  SIMCardPublicIPStatusSchema,
  SIMCardRegistrationCodeValidationSchema,
  SIMCardRegistrationCodeValidationsSchema,
  SimpleSIMCardSchema,
  WirelessConnectivityLogSchema,
} from '../../components/schemas'
import { SimCardsModel } from './model'

export const simCards = new Elysia()
  .model({
    CompleteOTAUpdate: CompleteOTAUpdateSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MobileOperatorNetworkPreferencesRequest: MobileOperatorNetworkPreferencesRequestSchema,
    MobileOperatorNetworkPreferencesResponse: MobileOperatorNetworkPreferencesResponseSchema,
    MobileOperatorNetworksPreferencesResponse: MobileOperatorNetworksPreferencesResponseSchema,
    PaginationMeta: PaginationMetaSchema,
    SIMCard: SIMCardSchema,
    SIMCardNetworkPreferenceWithOTAUpdates: SIMCardNetworkPreferenceWithOTAUpdatesSchema,
    SIMCardPublicIP: SIMCardPublicIPSchema,
    SIMCardPublicIPStatus: SIMCardPublicIPStatusSchema,
    SIMCardRegistrationCodeValidation: SIMCardRegistrationCodeValidationSchema,
    SIMCardRegistrationCodeValidations: SIMCardRegistrationCodeValidationsSchema,
    SimpleSIMCard: SimpleSIMCardSchema,
    WirelessConnectivityLog: WirelessConnectivityLogSchema,
  })
  .get('/sim_cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimCardsModel.SimCardsGetQuery,
    response: { 200: SimCardsModel.SimCardsGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Get all SIM cards',
      description: 'Get all SIM cards belonging to the user that match the given filters.',
      operationId: 'SimCardsGet',
    },
  })
  .post('/sim_cards/actions/validate_registration_codes', ({ body }) => { throw new Error('Not implemented') }, {
    body: SimCardsModel.postValidateRegistrationCodesBody,
    response: { 200: 'SIMCardRegistrationCodeValidations', default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Validate SIM cards registration codes',
      description: 'It validates whether SIM card registration codes are valid or not.',
      operationId: 'postValidateRegistrationCodes',
    },
  })
  .get('/sim_cards/:sim_card_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardGetParams,
    query: SimCardsModel.SimCardGetQuery,
    response: { 200: SimCardsModel.SimCardGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Get SIM card',
      description: 'Returns the details regarding a specific SIM card.',
      operationId: 'SimCardGet',
    },
  })
  .delete('/sim_cards/:sim_card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardDeleteParams,
    response: { 200: SimCardsModel.SimCardDeleteResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Deletes a SIM card',
      description:
        "The SIM card will be decommissioned, removed from your account and you will stop being charged.<br />The SIM card won't be able to connect to the network after the deletion is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be disabling <code>disabling</code>.<br />In order to re-enable the SIM card, you will need to re-register it.",
      operationId: 'SimCardDelete',
    },
  })
  .patch('/sim_cards/:sim_card_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardUpdateParams,
    body: 'SIMCard',
    response: { 200: SimCardsModel.SimCardUpdateResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Update a SIM card',
      description: "Updates a SIM card's group and tags",
      operationId: 'SimCardUpdate',
    },
  })
  .post('/sim_cards/:sim_card_id/actions/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardDisableParams,
    response: { 202: SimCardsModel.SimCardDisableResponse202, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Request a SIM card disable',
      description:
        "The SIM card won't be able to connect to the network after the disabling is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be <code>disabling</code>.\n",
      operationId: 'SimCardDisable',
    },
  })
  .post('/sim_cards/:sim_card_id/actions/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardEnableParams,
    response: { 202: SimCardsModel.SimCardEnableResponse202, 422: 'Errors', default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Request a SIM card enable',
      description:
        'The SIM card will be able to connect to the network once the enabling is complete, thus making it possible to consume data.<br/>\nTo enable a SIM card, it must be associated with SIM card group.<br/>\nTransitioning to the enabled state may take a period of time. Until the transition is completed, the SIM card status will be <code>enabling</code>.\n',
      operationId: 'SimCardEnable',
    },
  })
  .post('/sim_cards/:sim_card_id/actions/set_standby', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SimCardSetStandbyParams,
    response: { 202: SimCardsModel.SimCardSetStandbyResponse202, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Request setting a SIM card to standby',
      description:
        'The SIM card will be able to connect to the network once the process to set it to standby has been completed, thus making it possible to consume data.<br/>\nTo set a SIM card to standby, it must be associated with SIM card group.<br/>\nTransitioning to the standby state may take a period of time. Until the transition is completed, the SIM card status will be <code>setting_standby</code>.\n',
      operationId: 'SimCardSetStandby',
    },
  })
  .get('/sim_cards/:sim_card_id/network_preferences', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardNetworkPreferencesGetParams,
    query: SimCardsModel.SIMCardNetworkPreferencesGetQuery,
    response: { 200: SimCardsModel.SIMCardNetworkPreferencesGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Get network preferences',
      description: 'It returns the network preferences currently applied in the SIM card.\n',
      operationId: 'SIMCardNetworkPreferencesGet',
    },
  })
  .put('/sim_cards/:sim_card_id/network_preferences', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardNetworkPreferencesPutParams,
    body: SimCardsModel.SIMCardNetworkPreferencesPutBody,
    response: { 202: SimCardsModel.SIMCardNetworkPreferencesPutResponse202, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Set network preferences',
      description:
        'This API allows setting or updating a SIM card network preference. <br/><br/>\nEvery SIM card has default network preferences defined on Telnyx. These preferences will determine how a SIMCard will connect to the network by considering a list of preferable operators.<br/><br/>\nThere can be multiple scenarios where an operator can be preferred over another, for example, when a specific mobile operator can provide better network latency or better pricing.\n',
      operationId: 'SIMCardNetworkPreferencesPut',
    },
  })
  .delete('/sim_cards/:sim_card_id/network_preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardNetworkPreferencesDeleteParams,
    response: { 202: SimCardsModel.SIMCardNetworkPreferencesDeleteResponse202, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'DELETE network preferences',
      description:
        'This API asynchronously removes the custom-defined network preferences settings. After this operation is done the Telnyx default settings, the same applied for an unaltered SIM card, will be in place.\n',
      operationId: 'SIMCardNetworkPreferencesDelete',
    },
  })
  .get('/sim_cards/:sim_card_id/public_ip', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardPublicIPGetParams,
    response: { 200: SimCardsModel.SIMCardPublicIPGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Get SIM card public IP definition',
      description: 'It returns the public IP requested for a SIM card.\n',
      operationId: 'SIMCardPublicIPGet',
    },
  })
  .post('/sim_cards/:sim_card_id/public_ip', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardPublicIPPostParams,
    response: { 202: SimCardsModel.SIMCardPublicIPPostResponse202, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Set SIM card public IP',
      description:
        'This API will asynchronously map a random public IP to a SIM card, making it reachable on the public internet. <br/><br/>\n The request will return the resource as "provisioning" right away, and it\'ll eventually get "provisioned", meaning it completed the setup. <br/><br/>\n Setting up a public IP will generate charges, and we won\'t be able to provide the IP if the account doesn\'t have a balance. In that case, this operation will succeed, but its status will change to failed eventually, and the resource will be updated with the associated status. The IP resource will need to be deleted and re-created with our DELETE and POST APIs in this scenario.',
      operationId: 'SIMCardPublicIPPost',
    },
  })
  .delete('/sim_cards/:sim_card_id/public_ip', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.SIMCardPublicIPDeleteParams,
    response: {
      200: SimCardsModel.SIMCardPublicIPDeleteResponse200,
      202: SimCardsModel.SIMCardPublicIPDeleteResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['SIM Cards'],
      summary: 'Delete SIM card public IP',
      description: 'This API asynchronously removes an existing public IP from a SIM card.\n',
      operationId: 'SIMCardPublicIPDelete',
    },
  })
  .get('/sim_cards/:sim_card_id/wireless_connectivity_logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SimCardsModel.WirelessConnectivityLogsGetParams,
    query: SimCardsModel.WirelessConnectivityLogsGetQuery,
    response: { 200: SimCardsModel.WirelessConnectivityLogsGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Cards'],
      summary: 'List wireless connectivity logs',
      description:
        'This API allows listing a paginated collection of Wireless Connectivity Logs associated with a SIM Card, for troubleshooting purposes.',
      operationId: 'WirelessConnectivityLogsGet',
    },
  })
