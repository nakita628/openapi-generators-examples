import { t, type UnwrapSchema } from 'elysia'

export const NetModel = {
  connectBody: t.Object({
    endpoint: t.String({
      description: 'the endpoint to connect to expressed as either IP address or URL',
    }),
  }),
  connectResponse200: t.String({ description: '"already connected" or "added connection"' }),
  connectionsBody: t.Object({}),
  connectionsResponse200: t.Array(
    t.Object({
      connecting: t.Optional(
        t.Boolean({ description: 'True if the peer is connecting, otherwise false' }),
      ),
      last_handshake: t.Optional(
        t.Object(
          {
            agent: t.Optional(t.String({ description: 'Agent name' })),
            chain_id: t.Optional(t.Unknown()),
            generation: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Generation number' }),
            ),
            head_id: t.Optional(t.Unknown()),
            head_num: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Head number' }),
            ),
            key: t.Optional(t.Unknown()),
            last_irreversible_block_id: t.Optional(t.Unknown()),
            last_irreversible_block_num: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Last irreversible block number',
              }),
            ),
            network_version: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Incremental value above a computed base',
              }),
            ),
            node_id: t.Optional(t.Unknown()),
            os: t.Optional(t.String({ description: 'Operating system name' })),
            p2p_address: t.Optional(t.String({ description: 'IP address or URL of the peer' })),
            sig: t.Optional(t.Unknown()),
            time: t.Optional(t.Unknown()),
            token: t.Optional(t.Unknown()),
          },
          { description: 'Structure holding detailed information about the connection' },
        ),
      ),
      peer: t.Optional(t.String({ description: 'The IP address or URL of the peer' })),
      syncing: t.Optional(
        t.Boolean({ description: 'True if the peer is syncing, otherwise false' }),
      ),
    }),
  ),
  disconnectBody: t.Object({
    endpoint: t.String({
      description: 'the endpoint to disconnect from, expressed as either IP address or URL',
    }),
  }),
  disconnectResponse200: t.String({
    description: '"connection removed" or "no known connection for host"',
  }),
  statusBody: t.Object({
    endpoint: t.String({
      description: 'the endpoint to get the status for, to expressed as either IP address or URL',
    }),
  }),
  statusResponse200: t.Object({
    connecting: t.Optional(
      t.Boolean({ description: 'True if the peer is connecting, otherwise false' }),
    ),
    last_handshake: t.Optional(
      t.Object(
        {
          agent: t.Optional(t.String({ description: 'Agent name' })),
          chain_id: t.Optional(t.Unknown()),
          generation: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Generation number' }),
          ),
          head_id: t.Optional(t.Unknown()),
          head_num: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Head number' }),
          ),
          key: t.Optional(
            t.String({
              pattern: '^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$',
              title: 'PublicKey',
              description: 'Base58 encoded EOSIO public key',
            }),
          ),
          last_irreversible_block_id: t.Optional(t.Unknown()),
          last_irreversible_block_num: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Last irreversible block number' }),
          ),
          network_version: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Incremental value above a computed base',
            }),
          ),
          node_id: t.Optional(t.Unknown()),
          os: t.Optional(t.String({ description: 'Operating system name' })),
          p2p_address: t.Optional(t.String({ description: 'IP address or URL of the peer' })),
          sig: t.Optional(
            t.String({
              pattern: '^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$',
              title: 'Signature',
              description: 'Base58 encoded EOSIO cryptographic signature',
            }),
          ),
          time: t.Optional(
            t.String({
              pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$',
              title: 'DateTimeSeconds',
              description: 'Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss',
            }),
          ),
          token: t.Optional(t.String({ pattern: '^[0-9A-Fa-f]{64}$', title: 'Sha256' })),
        },
        { description: 'Structure holding detailed information about the connection' },
      ),
    ),
    peer: t.Optional(t.String({ description: 'The IP address or URL of the peer' })),
    syncing: t.Optional(t.Boolean({ description: 'True if the peer is syncing, otherwise false' })),
  }),
} as const

export type NetModel = { [k in keyof typeof NetModel]: UnwrapSchema<(typeof NetModel)[k]> }
