import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const netHandler = new Hono()
  .post(
    '/net/connect',
    describeRoute({
      description: 'Initiate a connection to a specified peer.',
      operationId: 'connect',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: '"already connected" or "added connection"' }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'connect',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.String({
            description: 'the endpoint to connect to expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/connections',
    describeRoute({
      description: 'Returns an array of all peer connection statuses.',
      operationId: 'connections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      connecting: Type.Optional(
                        Type.Boolean({
                          description: 'True if the peer is connecting, otherwise false',
                        }),
                      ),
                      last_handshake: Type.Optional(
                        Type.Object(
                          {
                            agent: Type.Optional(Type.String({ description: 'Agent name' })),
                            chain_id: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            generation: Type.Optional(
                              Type.Integer({ description: 'Generation number' }),
                            ),
                            head_id: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            head_num: Type.Optional(Type.Integer({ description: 'Head number' })),
                            key: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesKey,
                            ),
                            last_irreversible_block_id: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            last_irreversible_block_num: Type.Optional(
                              Type.Integer({ description: 'Last irreversible block number' }),
                            ),
                            network_version: Type.Optional(
                              Type.Integer({
                                description: 'Incremental value above a computed base',
                              }),
                            ),
                            node_id: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            os: Type.Optional(
                              Type.String({ description: 'Operating system name' }),
                            ),
                            p2p_address: Type.Optional(
                              Type.String({ description: 'IP address or URL of the peer' }),
                            ),
                            sig: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesSig,
                            ),
                            time: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesTime,
                            ),
                            token: Type.Optional(
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                          },
                          {
                            description:
                              'Structure holding detailed information about the connection',
                          },
                        ),
                      ),
                      peer: Type.Optional(
                        Type.String({ description: 'The IP address or URL of the peer' }),
                      ),
                      syncing: Type.Optional(
                        Type.Boolean({
                          description: 'True if the peer is syncing, otherwise false',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'connections',
    }),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/disconnect',
    describeRoute({
      description: 'Initiate disconnection from a specified peer.',
      operationId: 'disconnect',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description: '"connection removed" or "no known connection for host"',
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'disconnect',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.String({
            description: 'the endpoint to disconnect from, expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    describeRoute({
      description: 'Retrieves the connection status for a specified peer.',
      operationId: 'status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    connecting: Type.Optional(
                      Type.Boolean({
                        description: 'True if the peer is connecting, otherwise false',
                      }),
                    ),
                    last_handshake: Type.Optional(
                      Type.Object(
                        {
                          agent: Type.Optional(Type.String({ description: 'Agent name' })),
                          chain_id: Type.Optional(
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          generation: Type.Optional(
                            Type.Integer({ description: 'Generation number' }),
                          ),
                          head_id: Type.Optional(
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          head_num: Type.Optional(Type.Integer({ description: 'Head number' })),
                          key: Type.Optional(
                            Type.String({
                              pattern: '^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$',
                              description: 'Base58 encoded EOSIO public key',
                            }),
                          ),
                          last_irreversible_block_id: Type.Optional(
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          last_irreversible_block_num: Type.Optional(
                            Type.Integer({ description: 'Last irreversible block number' }),
                          ),
                          network_version: Type.Optional(
                            Type.Integer({
                              description: 'Incremental value above a computed base',
                            }),
                          ),
                          node_id: Type.Optional(
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          os: Type.Optional(Type.String({ description: 'Operating system name' })),
                          p2p_address: Type.Optional(
                            Type.String({ description: 'IP address or URL of the peer' }),
                          ),
                          sig: Type.Optional(
                            Type.String({
                              pattern: '^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$',
                              description: 'Base58 encoded EOSIO cryptographic signature',
                            }),
                          ),
                          time: Type.Optional(
                            Type.String({
                              pattern:
                                '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$',
                              description: 'Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss',
                            }),
                          ),
                          token: Type.Optional(Type.String({ pattern: '^[0-9A-Fa-f]{64}$' })),
                        },
                        {
                          description:
                            'Structure holding detailed information about the connection',
                        },
                      ),
                    ),
                    peer: Type.Optional(
                      Type.String({ description: 'The IP address or URL of the peer' }),
                    ),
                    syncing: Type.Optional(
                      Type.Boolean({ description: 'True if the peer is syncing, otherwise false' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'status',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.String({
            description:
              'the endpoint to get the status for, to expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
