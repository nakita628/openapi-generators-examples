import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type('string').describe('"already connected" or "added connection"'),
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
      type({
        endpoint: type('string').describe(
          'the endpoint to connect to expressed as either IP address or URL',
        ),
      }),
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
                type(
                  type({
                    'connecting?': type('boolean').describe(
                      'True if the peer is connecting, otherwise false',
                    ),
                    'last_handshake?': type({
                      'agent?': type('string').describe('Agent name'),
                      'chain_id?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                      'generation?': type('number.integer').describe('Generation number'),
                      'head_id?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                      'head_num?': type('number.integer').describe('Head number'),
                      'key?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesKey,
                      'last_irreversible_block_id?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                      'last_irreversible_block_num?': type('number.integer').describe(
                        'Last irreversible block number',
                      ),
                      'network_version?': type('number.integer').describe(
                        'Incremental value above a computed base',
                      ),
                      'node_id?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                      'os?': type('string').describe('Operating system name'),
                      'p2p_address?': type('string').describe('IP address or URL of the peer'),
                      'sig?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesSig,
                      'time?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesTime,
                      'token?':
                        Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                    }).describe('Structure holding detailed information about the connection'),
                    'peer?': type('string').describe('The IP address or URL of the peer'),
                    'syncing?': type('boolean').describe(
                      'True if the peer is syncing, otherwise false',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'connections',
    }),
    validator('json', type({})),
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
                type('string').describe('"connection removed" or "no known connection for host"'),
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
      type({
        endpoint: type('string').describe(
          'the endpoint to disconnect from, expressed as either IP address or URL',
        ),
      }),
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
                type({
                  'connecting?': type('boolean').describe(
                    'True if the peer is connecting, otherwise false',
                  ),
                  'last_handshake?': type({
                    'agent?': type('string').describe('Agent name'),
                    'chain_id?':
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                    'generation?': type('number.integer').describe('Generation number'),
                    'head_id?':
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                    'head_num?': type('number.integer').describe('Head number'),
                    'key?': type('string')
                      .and(/^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$/)
                      .describe('Base58 encoded EOSIO public key'),
                    'last_irreversible_block_id?':
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                    'last_irreversible_block_num?': type('number.integer').describe(
                      'Last irreversible block number',
                    ),
                    'network_version?': type('number.integer').describe(
                      'Incremental value above a computed base',
                    ),
                    'node_id?':
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                    'os?': type('string').describe('Operating system name'),
                    'p2p_address?': type('string').describe('IP address or URL of the peer'),
                    'sig?': type('string')
                      .and(/^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$/)
                      .describe('Base58 encoded EOSIO cryptographic signature'),
                    'time?': type('string')
                      .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$/)
                      .describe('Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss'),
                    'token?': type('string').and(/^[0-9A-Fa-f]{64}$/),
                  }).describe('Structure holding detailed information about the connection'),
                  'peer?': type('string').describe('The IP address or URL of the peer'),
                  'syncing?': type('boolean').describe(
                    'True if the peer is syncing, otherwise false',
                  ),
                }),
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
      type({
        endpoint: type('string').describe(
          'the endpoint to get the status for, to expressed as either IP address or URL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
