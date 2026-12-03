import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.string().meta({ description: '"already connected" or "added connection"' }),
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
      z.object({
        endpoint: z
          .string()
          .meta({
            description: 'the endpoint to connect to expressed as either IP address or URL',
          }),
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
                z.array(
                  z.object({
                    connecting: z
                      .boolean()
                      .meta({ description: 'True if the peer is connecting, otherwise false' })
                      .exactOptional(),
                    last_handshake: z
                      .object({
                        agent: z.string().meta({ description: 'Agent name' }).exactOptional(),
                        chain_id: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          )
                          .exactOptional(),
                        generation: z
                          .int()
                          .meta({ description: 'Generation number' })
                          .exactOptional(),
                        head_id: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          )
                          .exactOptional(),
                        head_num: z.int().meta({ description: 'Head number' }).exactOptional(),
                        key: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesKey,
                          )
                          .exactOptional(),
                        last_irreversible_block_id: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          )
                          .exactOptional(),
                        last_irreversible_block_num: z
                          .int()
                          .meta({ description: 'Last irreversible block number' })
                          .exactOptional(),
                        network_version: z
                          .int()
                          .meta({ description: 'Incremental value above a computed base' })
                          .exactOptional(),
                        node_id: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          )
                          .exactOptional(),
                        os: z
                          .string()
                          .meta({ description: 'Operating system name' })
                          .exactOptional(),
                        p2p_address: z
                          .string()
                          .meta({ description: 'IP address or URL of the peer' })
                          .exactOptional(),
                        sig: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesSig,
                          )
                          .exactOptional(),
                        time: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesTime,
                          )
                          .exactOptional(),
                        token: z
                          .lazy(
                            () =>
                              Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Structure holding detailed information about the connection',
                      })
                      .exactOptional(),
                    peer: z
                      .string()
                      .meta({ description: 'The IP address or URL of the peer' })
                      .exactOptional(),
                    syncing: z
                      .boolean()
                      .meta({ description: 'True if the peer is syncing, otherwise false' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'connections',
    }),
    validator('json', z.object({})),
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
                z
                  .string()
                  .meta({ description: '"connection removed" or "no known connection for host"' }),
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
      z.object({
        endpoint: z
          .string()
          .meta({
            description: 'the endpoint to disconnect from, expressed as either IP address or URL',
          }),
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
                z.object({
                  connecting: z
                    .boolean()
                    .meta({ description: 'True if the peer is connecting, otherwise false' })
                    .exactOptional(),
                  last_handshake: z
                    .object({
                      agent: z.string().meta({ description: 'Agent name' }).exactOptional(),
                      chain_id: z
                        .lazy(
                          () =>
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                        )
                        .exactOptional(),
                      generation: z
                        .int()
                        .meta({ description: 'Generation number' })
                        .exactOptional(),
                      head_id: z
                        .lazy(
                          () =>
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                        )
                        .exactOptional(),
                      head_num: z.int().meta({ description: 'Head number' }).exactOptional(),
                      key: z
                        .string()
                        .regex(/^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$/)
                        .meta({ description: 'Base58 encoded EOSIO public key' })
                        .exactOptional(),
                      last_irreversible_block_id: z
                        .lazy(
                          () =>
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                        )
                        .exactOptional(),
                      last_irreversible_block_num: z
                        .int()
                        .meta({ description: 'Last irreversible block number' })
                        .exactOptional(),
                      network_version: z
                        .int()
                        .meta({ description: 'Incremental value above a computed base' })
                        .exactOptional(),
                      node_id: z
                        .lazy(
                          () =>
                            Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                        )
                        .exactOptional(),
                      os: z.string().meta({ description: 'Operating system name' }).exactOptional(),
                      p2p_address: z
                        .string()
                        .meta({ description: 'IP address or URL of the peer' })
                        .exactOptional(),
                      sig: z
                        .string()
                        .regex(/^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$/)
                        .meta({ description: 'Base58 encoded EOSIO cryptographic signature' })
                        .exactOptional(),
                      time: z
                        .string()
                        .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$/)
                        .meta({
                          description: 'Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss',
                        })
                        .exactOptional(),
                      token: z
                        .string()
                        .regex(/^[0-9A-Fa-f]{64}$/)
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Structure holding detailed information about the connection',
                    })
                    .exactOptional(),
                  peer: z
                    .string()
                    .meta({ description: 'The IP address or URL of the peer' })
                    .exactOptional(),
                  syncing: z
                    .boolean()
                    .meta({ description: 'True if the peer is syncing, otherwise false' })
                    .exactOptional(),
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
      z.object({
        endpoint: z
          .string()
          .meta({
            description:
              'the endpoint to get the status for, to expressed as either IP address or URL',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
