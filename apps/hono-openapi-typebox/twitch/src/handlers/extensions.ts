import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetExtensionTransactionsResponseSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
  SendExtensionPubSubMessageBodySchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  CreateExtensionSecretResponseSchema,
  SendExtensionChatMessageBodySchema,
  GetExtensionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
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

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    describeRoute({
      summary: 'Gets an extension’s list of transactions.',
      description:
        'Gets an extension’s list of transactions. A transaction records the exchange of a currency (for example, Bits) for a digital product.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Bits'],
      externalDocs: {
        description: 'Get Extension Transactions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-transactions',
      },
      operationId: 'get-extension-transactions',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of transactions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionTransactionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET\n'https://api.twitch.tv/helix/extensions/transactions?extension_id=1234' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '74c52265-e214-48a6-91b9-23b6014e8041',
                        timestamp: '2019-01-28T04:15:53.325Z',
                        broadcaster_id: '439964613',
                        broadcaster_login: 'chikuseuma',
                        broadcaster_name: 'chikuseuma',
                        user_id: '424596340',
                        user_login: 'quotrok',
                        user_name: 'quotrok',
                        product_type: 'BITS_IN_EXTENSION',
                        product_data: {
                          domain: 'twitch.ext.uo6dggojyb8d6soh92zknwmi5ej1q2',
                          sku: 'testSku100',
                          cost: { amount: 100, type: 'bits' },
                          inDevelopment: false,
                          displayName: 'Test Product 100',
                          expiration: '',
                          broadcast: false,
                        },
                      },
                      {
                        id: '8d303dc6-a460-4945-9f48-59c31d6735cb',
                        timestamp: '2019-01-18T09:10:13.397Z',
                        broadcaster_id: '439964613',
                        broadcaster_login: 'chikuseuma',
                        broadcaster_name: 'chikuseuma',
                        user_id: '439966926',
                        user_login: 'liscuit',
                        user_name: 'liscuit',
                        product_type: 'BITS_IN_EXTENSION',
                        product_data: {
                          domain: 'twitch.ext.uo6dggojyb8d6soh92zknwmi5ej1q2',
                          sku: 'testSku200',
                          cost: { amount: 200, type: 'bits' },
                          inDevelopment: false,
                          displayName: 'Test Product 200',
                          expiration: '',
                          broadcast: false,
                        },
                      },
                    ],
                    pagination: { cursor: 'cursorString' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _extension\\_id_ query parameter is required.\n* The request specified too many _id_ query parameters.\n* The pagination cursor is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token.\n* The access token is not valid.\n* The ID in the _extension\\_id_ query parameter must match the client ID in the access token.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': {
          description:
            '* One or more of the transaction IDs specified using the _id_ query parameter were not found.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.String(),
          id: Type.Optional(Type.Array(Type.String())),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    describeRoute({
      summary: 'Gets the specified configuration segment from the specified extension.',
      description:
        'Gets the specified configuration segment from the specified extension.\n\n**Rate Limits**: You may retrieve each segment a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Extension Configuration Segment',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-configuration-segment',
      },
      operationId: 'get-extension-configuration-segment',
      responses: {
        '200': {
          description: 'Successfully retrieved the configurations.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionConfigurationSegmentResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "The following example shows a global segment that contains a plain-text string in the `content` field.\n\n_Request:_\n\nGets the global configuration segment from the specified extension. Because the request gets the global segment, it must not include the _broadcaster\\_id_ query parameter.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions/configurations?extension_id=<your extension id>&segment=global' \\\n-H 'Authorization: Bearer <your JWT token>' \\\n-H 'Client-Id: <your client ID>'\n```",
                  value: {
                    data: [{ segment: 'global', content: 'hello config!', version: '0.0.1' }],
                  },
                },
                'Example 2': {
                  description:
                    "The following example shows a global segment that contains a string-encoded JSON object in the `content` field.\n\n_Request:_\n\nGets the global configuration segment from the specified extension. Because the request gets the global segment, it must not include the _broadcaster\\_id_ query parameter.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions/configurations?extension_id=<your extension id>&segment=global' \\\n-H 'Authorization: Bearer <your JWT token>' \\\n-H 'Client-Id: <your client ID>'\n```",
                  value: {
                    data: [{ segment: 'global', content: '{"foo":"bar"}', version: '0.0.1' }],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _extension\\_id_ query parameter is required.\n* The value in the _segment_ query parameter is not valid.\n* The _broadcaster\\_id_ query parameter is required if the _segment_ query parameter is set to broadcaster or developer.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
        '429': {
          description:
            '* The app exceeded the number of requests that it may make per minute. See Rate Limits above.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.Optional(Type.String()),
          extension_id: Type.String(),
          segment: Type.Union([
            Type.Literal('broadcaster'),
            Type.Literal('developer'),
            Type.Literal('global'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/configurations',
    describeRoute({
      summary: 'Updates a configuration segment.',
      description:
        'Updates a configuration segment. The segment is limited to 5 KB. Extensions that are active on a channel do not receive the updated configuration.\n\n**Rate Limits**: You may update the configuration a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Set Extension Configuration Segment',
        url: 'https://dev.twitch.tv/docs/api/reference#set-extension-configuration-segment',
      },
      operationId: 'set-extension-configuration-segment',
      responses: {
        '204': {
          description:
            'Successfully updated the configuration.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/configurations\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "segment": "global",\n  "version": "0.0.1",\n  "content": "hello config!"\n}\'\n```',
        },
        '400': {
          description:
            '* The `broadcaster_id` field is required if `segment` is set to developer or broadcaster.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(SetExtensionConfigurationSegmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/required_configuration',
    describeRoute({
      summary: 'Updates the extension’s required_configuration string.',
      description:
        'Updates the extension’s required\\_configuration string. Use this endpoint if your extension requires the broadcaster to configure the extension before activating it (to require configuration, you must select **Custom/My Own Service** in Extension [Capabilities](https://dev.twitch.tv/docs/extensions/life-cycle/#capabilities)). For more information, see [Required Configurations](https://dev.twitch.tv/docs/extensions/building#required-configurations) and [Setting Required Configuration](https://dev.twitch.tv/docs/extensions/building#setting-required-configuration-with-the-configuration-service-optional).\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an EBS. For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). Set the `role` field to _external_ and the `user_id` field to the ID of the user that owns the extension.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Set Extension Required Configuration',
        url: 'https://dev.twitch.tv/docs/api/reference#set-extension-required-configuration',
      },
      operationId: 'set-extension-required-configuration',
      responses: {
        '204': {
          description:
            'Successfully updated the extension’s required\\_configuration string.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/required_configuration?broadcaster_id=274637212\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "required_configuration": "RCS",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.1"\n}\'\n```',
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The `extension_id` field is required.\n* The `extension_version` field is required.\n* The `required_configuration` field is required.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SetExtensionRequiredConfigurationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/pubsub',
    describeRoute({
      summary: 'Sends a message to one or more viewers.',
      description:
        'Sends a message to one or more viewers. You can send messages to a specific channel or to all channels where your extension is active. This endpoint uses the same mechanism as the [send](https://dev.twitch.tv/docs/extensions/reference#send) JavaScript helper function used to send messages.\n\n**Rate Limits**: You may send a maximum of 100 messages per minute per combination of extension client ID and broadcaster ID.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)) along with the `channel_id` and `pubsub_perms` fields. The `role` field must be set to _external_.\n\nTo send the message to a specific channel, set the `channel_id` field in the JWT to the channel’s ID and set the `pubsub_perms.send` array to _broadcast_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "27419011",\n  "pubsub_perms": {\n    "send":[\n      "broadcast"\n    ]\n  }\n}\n\n```\n\nTo send the message to all channels on which your extension is active, set the `channel_id` field to _all_ and set the `pubsub_perms.send` array to _global_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "all",\n  "pubsub_perms": {\n    "send":[\n      "global"\n    ]\n  }\n}\n\n```',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Send Extension PubSub Message',
        url: 'https://dev.twitch.tv/docs/api/reference#send-extension-pubsub-message',
      },
      operationId: 'send-extension-pubsub-message',
      responses: {
        '204': {
          description:
            'Successfully sent the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/pubsub\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "message": "hello world!",\n  "broadcaster_id": "141981764",\n  "target": ["broadcast"]\n}\'\n```',
        },
        '400': {
          description:
            "* The `broadcaster_id` field in the request's body may only be set if the `is_global_broadcast` field is set to **false**.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
        '403': {
          description:
            '* The channel found in the JWT provided is not the same as the channel specfieid in `broadcaster_id`\n* JWT could not be verified',
        },
        '422': { description: '* The message is too large.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(SendExtensionPubSubMessageBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/live',
    describeRoute({
      summary:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.',
      description:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.\n\nIt may take a few minutes for the list to include or remove broadcasters that have recently gone live or stopped broadcasting.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Extension Live Channels',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-live-channels',
      },
      operationId: 'get-extension-live-channels',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of broadcasters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionLiveChannelsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions/live?extension_id=uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '252766116',
                        broadcaster_name: 'swoosh_xii',
                        game_name: "Tom Clancy's Rainbow Six Siege",
                        game_id: '460630',
                        title:
                          "[PS4] ITA/ENG UNRANKED CHILLIN' (SUB 1/15) - !instagram !donation !sens !team !youtube",
                      },
                      {
                        broadcaster_id: '264525686',
                        broadcaster_name: 'gaddem_',
                        game_name: 'For Honor',
                        game_id: '490382',
                        title: 'any Kätzchen ? - 680 Rep + > Kompetitive Kitten',
                      },
                      {
                        broadcaster_id: '264787895',
                        broadcaster_name: 'LenhadorGameplay',
                        game_name: 'For Honor',
                        game_id: '490382',
                        title: 'Vazou o novo personagem! *Triste*',
                      },
                    ],
                    pagination:
                      'YVc1emRHRnNiQ015TmpJek5qazVOVHBoYWpKbGRIZDFaR0Z5YjNCMGN6UTJNMkZ1TUdwM2FHWnBZbm8yYW5rNjoy',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _extension\\_id_ query parameter is required.\n* The pagination cursor is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': {
          description:
            "* The extension specified in the _extension\\_id_ query parameter was not found or it's not being used in a live stream.",
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.String(),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/jwt/secrets',
    describeRoute({
      summary: 'Gets an extension’s list of shared secrets.',
      description:
        'Gets an extension’s list of shared secrets.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Extension Secrets',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-secrets',
      },
      operationId: 'get-extension-secrets',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of secrets.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionSecretsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions/jwt/secrets?extension_id=uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        format_version: 1,
                        secrets: [
                          {
                            content: 'secret',
                            active_at: '2021-03-29T06:58:40.858343036Z',
                            expires_at: '2121-03-05T06:58:40.858343036Z',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _extension\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/jwt/secrets',
    describeRoute({
      summary: 'Creates a shared secret used to sign and verify JWT tokens.',
      description:
        'Creates a shared secret used to sign and verify JWT tokens. Creating a new secret removes the current secrets from service. Use this function only when you are ready to use the new secret it returns.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Create Extension Secret',
        url: 'https://dev.twitch.tv/docs/api/reference#create-extension-secret',
      },
      operationId: 'create-extension-secret',
      responses: {
        '200': {
          description: 'Successfully created the new secret.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateExtensionSecretResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/extensions/jwt/secrets?extension_id=uo6dggojyb8d6soh92zknwmi5ej1q2&delay=600' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        format_version: 1,
                        secrets: [
                          {
                            content: 'old-secret',
                            active_at: '2021-03-29T06:58:40.858343036Z',
                            expires_at: '2021-04-22T05:21:54.99261682Z',
                          },
                          {
                            content: 'new-secret',
                            active_at: '2021-04-22T04:16:54.996365329Z',
                            expires_at: '2121-03-29T04:16:54.996365329Z',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _extension\\_id_ query parameter is required.\n* The delay specified in the _delay_ query parameter is too short.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.String(),
          delay: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .post(
    '/extensions/chat',
    describeRoute({
      summary: 'Sends a message to the specified broadcaster’s chat room.',
      description:
        'Sends a message to the specified broadcaster’s chat room. The extension’s name is used as the username for the message in the chat room. To send a chat message, your extension must enable **Chat Capabilities** (under your extension’s **Capabilities** tab).\n\n**Rate Limits**: You may send a maximum of 12 messages per minute per channel.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` and `user_id` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Send Extension Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#send-extension-chat-message',
      },
      operationId: 'send-extension-chat-message',
      responses: {
        '204': {
          description:
            'Successfully sent the chat message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/chat?broadcaster_id=237757755\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "text": "Hello",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.9"\n}\n```',
        },
        '400': {
          description:
            "* The _broadcaster\\_id_ query parameter is required.\n* The `extension_id` field in the request's body is required.\n* The `extension_version` field in the request's body is required.\n* The `text` field in the request's body is required.\n* The message is too long.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a JWT token.\n* The ID in the _broadcaster\\_id_ query parameter must match the `channel_id` claim in the JWT.\n* The JWT token is not valid.\n* The Client-Id header is required.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SendExtensionChatMessageBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    describeRoute({
      summary: 'Gets information about an extension.',
      description:
        'Gets information about an extension.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` field (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)), and the `role` field must be set to _external_.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Extensions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extensions',
      },
      operationId: 'get-extensions',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of extensions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions?extension_id=uo6dggojyb8d6soh92zknwmi5ej1q2&extension_version=0.0.9' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        author_name: 'Twitch Developers',
                        bits_enabled: true,
                        can_install: false,
                        configuration_location: 'hosted',
                        description:
                          'An extension for testing all the features that we add to extensions',
                        eula_tos_url: '',
                        has_chat_support: true,
                        icon_url:
                          'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/logob6c995d8-8b45-48cc-a748-b256e92ac1cd',
                        icon_urls: {
                          '100x100':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/logob6c995d8-8b45-48cc-a748-b256e92ac1cd',
                          '24x24':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/taskbar905b19da-e7e5-4d8f-beb7-f543a861ac1e',
                          '300x200':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/discoveryd9545b2c-5474-46d7-a523-1c3835d862ce',
                        },
                        id: 'pgn0bjv51epi7eaekt53tovjnc82qo',
                        name: 'Official Developers Demo',
                        privacy_policy_url: '',
                        request_identity_link: true,
                        screenshot_urls: [
                          'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/screenshotbdec475d-3d2f-4378-b334-941dfddc897a',
                        ],
                        state: 'Released',
                        subscriptions_support_level: 'optional',
                        summary: 'Test ALL the extensions features!',
                        support_email: 'dx-extensions-test-dev@justin.tv',
                        version: '0.0.9',
                        viewer_summary: 'Test ALL the extensions features!',
                        views: {
                          mobile: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                          },
                          panel: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            height: 300,
                            can_link_external_content: false,
                          },
                          video_overlay: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            can_link_external_content: false,
                          },
                          component: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            aspect_width: 0,
                            aspect_height: 0,
                            aspect_ratio_x: 48000,
                            aspect_ratio_y: 36000,
                            autoscale: true,
                            scale_pixels: 1024,
                            target_height: 5333,
                            size: 0,
                            zoom: false,
                            zoom_pixels: 0,
                            can_link_external_content: false,
                          },
                        },
                        allowlisted_config_urls: [],
                        allowlisted_panel_urls: [],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _extension\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The request must specify the Authorization header.\n* The Authorization header is required and must specify a JWT token.\n* The JWT token is not valid.\n* The request must specify the Client-Id header.',
        },
        '404': {
          description: '* The extension in the _extension\\_id_ query parameter was not found.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.String(),
          extension_version: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    describeRoute({
      summary: 'Gets information about a released extension.',
      description:
        'Gets information about a released extension. Returns the extension if its `state` is Released.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Released Extensions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-released-extensions',
      },
      operationId: 'get-released-extensions',
      responses: {
        '200': {
          description: 'Successfully retrieved the extension.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetReleasedExtensionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/extensions/released?extension_version=0.0.9&extension_id=uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        author_name: 'Twitch Developer Experience',
                        bits_enabled: true,
                        can_install: false,
                        configuration_location: 'hosted',
                        description:
                          'An extension for testing all the features that we add to extensions',
                        eula_tos_url: '',
                        has_chat_support: true,
                        icon_url:
                          'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/logob6c995d8-8b45-48cc-a748-b256e92ac1cd',
                        icon_urls: {
                          '100x100':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/logob6c995d8-8b45-48cc-a748-b256e92ac1cd',
                          '24x24':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/taskbar905b19da-e7e5-4d8f-beb7-f543a861ac1e',
                          '300x200':
                            'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/discoveryd9545b2c-5474-46d7-a523-1c3835d862ce',
                        },
                        id: 'pgn0bjv51epi7eaekt53tovjnc82qo',
                        name: 'Official Developer Experience Demo',
                        privacy_policy_url: '',
                        request_identity_link: true,
                        screenshot_urls: [
                          'https://extensions-discovery-images.twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.8/screenshotbdec475d-3d2f-4378-b334-941dfddc897a',
                        ],
                        state: 'Released',
                        subscriptions_support_level: 'optional',
                        summary: 'Test ALL the extensions features!',
                        support_email: 'dx-extensions-test-dev@justin.tv',
                        version: '0.0.9',
                        viewer_summary: 'Test ALL the extensions features!',
                        views: {
                          mobile: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                          },
                          panel: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            height: 300,
                            can_link_external_content: false,
                          },
                          video_overlay: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            can_link_external_content: false,
                          },
                          component: {
                            viewer_url:
                              'https://pgn0bjv51epi7eaekt53tovjnc82qo.ext-twitch.tv/pgn0bjv51epi7eaekt53tovjnc82qo/0.0.9/f9a0d8aae0f9dd0b2d6ef3416b96bc79/index.html',
                            aspect_width: 0,
                            aspect_height: 0,
                            aspect_ratio_x: 48000,
                            aspect_ratio_y: 36000,
                            autoscale: true,
                            scale_pixels: 1024,
                            target_height: 5333,
                            size: 0,
                            zoom: false,
                            zoom_pixels: 0,
                            can_link_external_content: false,
                          },
                        },
                        allowlisted_config_urls: [],
                        allowlisted_panel_urls: [],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _extension\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': {
          description:
            '* The extension specified in the _extension\\_id_ query parameter was not found or is not released.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.String(),
          extension_version: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
