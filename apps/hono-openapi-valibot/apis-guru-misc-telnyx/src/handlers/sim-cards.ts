import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MobileOperatorNetworkPreferencesRequestSchema,
  SIMCardSchema,
  SIMCardRegistrationCodeValidationsSchema,
  DELETESIMCardNetworkPreferenceResponseResponse,
  DecommissionedSIMCardPublicIPResponseResponse,
  DeleteSimCardResponseResponse,
  GenericErrorResponseResponse,
  GetSimCardResponseResponse,
  PUTSIMCardNetworkPreferenceResponseResponse,
  ReceivedSIMCardPublicIPResponseResponse,
  SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse,
  SIMCardPublicIPResponseResponse,
  SearchSimCardsResponseResponse,
  SimpleSimCardResponseResponse,
  UnprocessableEntityResponse,
  UpdateSimCardResponseResponse,
  WirelessConnectivityLogCollectionResponseResponse,
} from '../components'

export const simCardsHandler = new Hono()
  .get(
    '/sim_cards',
    describeRoute({
      description: 'Get all SIM cards belonging to the user that match the given filters.',
      operationId: 'SimCardsGet',
      responses: { '200': SearchSimCardsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get all SIM cards',
      tags: ['SIM Cards'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        include_sim_card_group: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
        'filter[sim_card_group_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
        ),
        'filter[tags]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
          ),
        ),
        'filter[iccid]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['89310410106543789301'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/actions/validate_registration_codes',
    describeRoute({
      description: 'It validates whether SIM card registration codes are valid or not.',
      operationId: 'postValidateRegistrationCodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SIMCardRegistrationCodeValidationsSchema) },
          },
          description: 'Successful',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Validate SIM cards registration codes',
      tags: ['SIM Cards'],
    }),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ registration_codes: v.array(v.string()) })),
        v.description('The object containing the Array of SIM card registration codes.'),
        v.metadata({ examples: [{ registration_codes: ['123456780', '1231231230'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:id',
    describeRoute({
      description: 'Returns the details regarding a specific SIM card.',
      operationId: 'SimCardGet',
      responses: { '200': GetSimCardResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get SIM card',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        include_sim_card_group: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:id',
    describeRoute({
      description:
        "The SIM card will be decommissioned, removed from your account and you will stop being charged.<br />The SIM card won't be able to connect to the network after the deletion is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be disabling <code>disabling</code>.<br />In order to re-enable the SIM card, you will need to re-register it.",
      operationId: 'SimCardDelete',
      responses: { '200': DeleteSimCardResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Deletes a SIM card',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_cards/:id',
    describeRoute({
      description: "Updates a SIM card's group and tags",
      operationId: 'SimCardUpdate',
      responses: { '200': UpdateSimCardResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a SIM card',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    validator('json', SIMCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/disable',
    describeRoute({
      description:
        "The SIM card won't be able to connect to the network after the disabling is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be <code>disabling</code>.\n",
      operationId: 'SimCardDisable',
      responses: { '202': SimpleSimCardResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Request a SIM card disable',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/enable',
    describeRoute({
      description:
        'The SIM card will be able to connect to the network once the enabling is complete, thus making it possible to consume data.<br/>\nTo enable a SIM card, it must be associated with SIM card group.<br/>\nTransitioning to the enabled state may take a period of time. Until the transition is completed, the SIM card status will be <code>enabling</code>.\n',
      operationId: 'SimCardEnable',
      responses: {
        '202': SimpleSimCardResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Request a SIM card enable',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/set_standby',
    describeRoute({
      description:
        'The SIM card will be able to connect to the network once the process to set it to standby has been completed, thus making it possible to consume data.<br/>\nTo set a SIM card to standby, it must be associated with SIM card group.<br/>\nTransitioning to the standby state may take a period of time. Until the transition is completed, the SIM card status will be <code>setting_standby</code>.\n',
      operationId: 'SimCardSetStandby',
      responses: { '202': SimpleSimCardResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Request setting a SIM card to standby',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/network_preferences',
    describeRoute({
      description: 'It returns the network preferences currently applied in the SIM card.\n',
      operationId: 'SIMCardNetworkPreferencesGet',
      responses: {
        '200': SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get network preferences',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        include_ota_updates: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sim_cards/:sim_card_id/network_preferences',
    describeRoute({
      description:
        'This API allows setting or updating a SIM card network preference. <br/><br/>\nEvery SIM card has default network preferences defined on Telnyx. These preferences will determine how a SIMCard will connect to the network by considering a list of preferable operators.<br/><br/>\nThere can be multiple scenarios where an operator can be preferred over another, for example, when a specific mobile operator can provide better network latency or better pricing.\n',
      operationId: 'SIMCardNetworkPreferencesPut',
      responses: {
        '202': PUTSIMCardNetworkPreferenceResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Set network preferences',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          mobile_operator_networks_preferences: v.pipe(
            v.array(MobileOperatorNetworkPreferencesRequestSchema),
            v.description(
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/network_preferences',
    describeRoute({
      description:
        'This API asynchronously removes the custom-defined network preferences settings. After this operation is done the Telnyx default settings, the same applied for an unaltered SIM card, will be in place.\n',
      operationId: 'SIMCardNetworkPreferencesDelete',
      responses: {
        '202': DELETESIMCardNetworkPreferenceResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'DELETE network preferences',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/public_ip',
    describeRoute({
      description: 'It returns the public IP requested for a SIM card.\n',
      operationId: 'SIMCardPublicIPGet',
      responses: { '200': SIMCardPublicIPResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get SIM card public IP definition',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:sim_card_id/public_ip',
    describeRoute({
      description:
        'This API will asynchronously map a random public IP to a SIM card, making it reachable on the public internet. <br/><br/>\n The request will return the resource as "provisioning" right away, and it\'ll eventually get "provisioned", meaning it completed the setup. <br/><br/>\n Setting up a public IP will generate charges, and we won\'t be able to provide the IP if the account doesn\'t have a balance. In that case, this operation will succeed, but its status will change to failed eventually, and the resource will be updated with the associated status. The IP resource will need to be deleted and re-created with our DELETE and POST APIs in this scenario.',
      operationId: 'SIMCardPublicIPPost',
      responses: {
        '202': ReceivedSIMCardPublicIPResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Set SIM card public IP',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/public_ip',
    describeRoute({
      description: 'This API asynchronously removes an existing public IP from a SIM card.\n',
      operationId: 'SIMCardPublicIPDelete',
      responses: {
        '200': DecommissionedSIMCardPublicIPResponseResponse,
        '202': ReceivedSIMCardPublicIPResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete SIM card public IP',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/wireless_connectivity_logs',
    describeRoute({
      description:
        'This API allows listing a paginated collection of Wireless Connectivity Logs associated with a SIM Card, for troubleshooting purposes.',
      operationId: 'WirelessConnectivityLogsGet',
      responses: {
        '200': WirelessConnectivityLogCollectionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List wireless connectivity logs',
      tags: ['SIM Cards'],
    }),
    validator(
      'param',
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
