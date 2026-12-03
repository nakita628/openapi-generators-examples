import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_sim_card_group: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'filter[sim_card_group_id]': Type.Optional(
            Type.String({ format: 'uuid', examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
          'filter[tags]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['personal', 'customers', 'active-customers']],
            }),
          ),
          'filter[iccid]': Type.Optional(Type.String({ examples: ['89310410106543789301'] })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SIMCardRegistrationCodeValidationsSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object(
          { registration_codes: Type.Optional(Type.Array(Type.String())) },
          {
            description: 'The object containing the Array of SIM card registration codes.',
            examples: [{ registration_codes: ['123456780', '1231231230'] }],
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_sim_card_group: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SIMCardSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_ota_updates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mobile_operator_networks_preferences: Type.Optional(
            Type.Array(MobileOperatorNetworkPreferencesRequestSchema, {
              description:
                'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
            }),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sim_card_id: Type.String({
            format: 'uuid',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
