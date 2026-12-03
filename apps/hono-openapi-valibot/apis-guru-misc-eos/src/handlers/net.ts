import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(v.string(), v.description('"already connected" or "added connection"')),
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
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description('the endpoint to connect to expressed as either IP address or URL'),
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
                v.array(
                  v.partial(
                    v.object({
                      connecting: v.pipe(
                        v.boolean(),
                        v.description('True if the peer is connecting, otherwise false'),
                      ),
                      last_handshake: v.pipe(
                        v.partial(
                          v.object({
                            agent: v.pipe(v.string(), v.description('Agent name')),
                            chain_id: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            generation: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Generation number'),
                            ),
                            head_id: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            head_num: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Head number'),
                            ),
                            key: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesKey,
                            ),
                            last_irreversible_block_id: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            last_irreversible_block_num: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Last irreversible block number'),
                            ),
                            network_version: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Incremental value above a computed base'),
                            ),
                            node_id: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                            os: v.pipe(v.string(), v.description('Operating system name')),
                            p2p_address: v.pipe(
                              v.string(),
                              v.description('IP address or URL of the peer'),
                            ),
                            sig: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesSig,
                            ),
                            time: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesTime,
                            ),
                            token: v.lazy(
                              () =>
                                Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                            ),
                          }),
                        ),
                        v.description(
                          'Structure holding detailed information about the connection',
                        ),
                      ),
                      peer: v.pipe(v.string(), v.description('The IP address or URL of the peer')),
                      syncing: v.pipe(
                        v.boolean(),
                        v.description('True if the peer is syncing, otherwise false'),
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
    validator('json', v.partial(v.object({}))),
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
                v.pipe(
                  v.string(),
                  v.description('"connection removed" or "no known connection for host"'),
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
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description('the endpoint to disconnect from, expressed as either IP address or URL'),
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
                v.partial(
                  v.object({
                    connecting: v.pipe(
                      v.boolean(),
                      v.description('True if the peer is connecting, otherwise false'),
                    ),
                    last_handshake: v.pipe(
                      v.partial(
                        v.object({
                          agent: v.pipe(v.string(), v.description('Agent name')),
                          chain_id: v.lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          generation: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Generation number'),
                          ),
                          head_id: v.lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          head_num: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Head number'),
                          ),
                          key: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$/),
                            ),
                            v.description('Base58 encoded EOSIO public key'),
                          ),
                          last_irreversible_block_id: v.lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          last_irreversible_block_num: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Last irreversible block number'),
                          ),
                          network_version: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Incremental value above a computed base'),
                          ),
                          node_id: v.lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          ),
                          os: v.pipe(v.string(), v.description('Operating system name')),
                          p2p_address: v.pipe(
                            v.string(),
                            v.description('IP address or URL of the peer'),
                          ),
                          sig: v.pipe(
                            v.pipe(v.string(), v.regex(/^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$/)),
                            v.description('Base58 encoded EOSIO cryptographic signature'),
                          ),
                          time: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$/,
                              ),
                            ),
                            v.description('Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss'),
                          ),
                          token: v.pipe(v.string(), v.regex(/^[0-9A-Fa-f]{64}$/)),
                        }),
                      ),
                      v.description('Structure holding detailed information about the connection'),
                    ),
                    peer: v.pipe(v.string(), v.description('The IP address or URL of the peer')),
                    syncing: v.pipe(
                      v.boolean(),
                      v.description('True if the peer is syncing, otherwise false'),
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
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description(
            'the endpoint to get the status for, to expressed as either IP address or URL',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
