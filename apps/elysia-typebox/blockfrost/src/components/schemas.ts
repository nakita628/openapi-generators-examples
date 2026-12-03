import { t } from 'elysia'

export const AssetOnchainMetadataCip25Schema = t.Object(
  {
    name: t.String({ example: 'My NFT token', description: 'Name of the asset' }),
    image: t.Union([t.String(), t.Array(t.String())], {
      example: 'ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226',
      description: 'URI(s) of the associated asset',
    }),
    description: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        example: 'My NFT token description',
        description: 'Additional description',
      }),
    ),
    mediaType: t.Optional(
      t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
    ),
    files: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'myimage', description: 'Name of the file' })),
          mediaType: t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
          src: t.Union([t.String(), t.Array(t.String())], {
            example: 'My NFT token description',
            description: 'URI pointing to a resource of this mime type',
          }),
        }),
      ),
    ),
  },
  {
    description:
      'On-chain metadata stored in the minting transaction under label 721,\nwhich adheres to https://cips.cardano.org/cips/cip25/\n',
  },
)

export const OnchainMetadataCip25Schema = AssetOnchainMetadataCip25Schema

export const AssetOnchainMetadataCip68Ft333Schema = t.Object(
  {
    name: t.String({ example: 'My FT token', description: 'Name of the asset' }),
    description: t.String({
      example: 'My FT token description',
      description: 'Additional description',
    }),
    logo: t.Optional(
      t.String({
        example: 'ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226',
        description: 'URI(s) of the associated asset',
      }),
    ),
    ticker: t.Optional(t.String({ example: 'TOK', description: 'Ticker' })),
    decimals: t.Optional(t.Number({ example: 8, description: 'Number of decimals' })),
  },
  {
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 333 FT Standard https://cips.cardano.org/cips/cip68/\n',
  },
)

export const OnchainMetadataCip68Ft333Schema = AssetOnchainMetadataCip68Ft333Schema

export const AssetOnchainMetadataCip68Nft222Schema = t.Object(
  {
    name: t.String({ example: 'My NFT token', description: 'Name of the asset' }),
    image: t.String({
      example: 'ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226',
      description: 'URI(s) of the associated asset',
    }),
    description: t.Optional(
      t.String({ example: 'My NFT token description', description: 'Additional description' }),
    ),
    mediaType: t.Optional(
      t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
    ),
    files: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'myimage', description: 'Name of the file' })),
          mediaType: t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
          src: t.Union([t.String(), t.Array(t.String())], {
            example: 'My NFT token description',
            description: 'URI pointing to a resource of this mime type',
          }),
        }),
      ),
    ),
  },
  {
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  },
)

export const OnchainMetadataCip68Nft222Schema = AssetOnchainMetadataCip68Nft222Schema

export const AssetOnchainMetadataCip68Rft444Schema = t.Object(
  {
    name: t.String({ example: 'My NFT token', description: 'Name of the asset' }),
    image: t.String({
      example: 'ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226',
      description: 'URI(s) of the associated asset',
    }),
    description: t.Optional(
      t.String({ example: 'My NFT token description', description: 'Additional description' }),
    ),
    mediaType: t.Optional(
      t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
    ),
    decimals: t.Optional(t.Number({ example: 8, description: 'Number of decimals' })),
    files: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'myimage', description: 'Name of the file' })),
          mediaType: t.String({ example: 'image/jpeg', description: 'Mime sub-type of image' }),
          src: t.Union([t.String(), t.Array(t.String())], {
            example: 'My NFT token description',
            description: 'URI pointing to a resource of this mime type',
          }),
        }),
      ),
    ),
  },
  {
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  },
)

export const OnchainMetadataCip68Rft444Schema = AssetOnchainMetadataCip68Rft444Schema

export const BlockContentSchema = t.Object({
  time: t.Integer({
    maximum: 9007199254740991,
    example: 1641338934,
    description: 'Block creation time in UNIX time',
  }),
  height: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 15243593, description: 'Block number' }),
    t.Null(),
  ]),
  hash: t.String({
    example: '4ea1ba291e8eef538635a53e59fddba7810d1679631cc3aed7c8e6c4091a516a',
    description: 'Hash of the block',
  }),
  slot: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 412162133, description: 'Slot number' }),
    t.Null(),
  ]),
  epoch: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 425, description: 'Epoch number' }),
    t.Null(),
  ]),
  epoch_slot: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 12, description: 'Slot within the epoch' }),
    t.Null(),
  ]),
  slot_leader: t.String({
    example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2qnikdy',
    description:
      'Bech32 ID of the slot leader or specific block description in case there is no slot leader',
  }),
  size: t.Integer({ maximum: 9007199254740991, example: 3, description: 'Block size in Bytes' }),
  tx_count: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Number of transactions in the block',
  }),
  output: t.Union([
    t.String({
      example: '128314491794',
      description: 'Total output within the block in Lovelaces',
    }),
    t.Null(),
  ]),
  fees: t.Union([
    t.String({ example: '592661', description: 'Total fees within the block in Lovelaces' }),
    t.Null(),
  ]),
  block_vrf: t.Union([
    t.String({
      minLength: 65,
      maxLength: 65,
      example: 'vrf_vk1wf2k6lhujezqcfe00l6zetxpnmh9n6mwhpmhm0dvfh3fxgmdnrfqkms8ty',
      description: 'VRF key of the block',
    }),
    t.Null(),
  ]),
  op_cert: t.Union([
    t.String({
      example: 'da905277534faf75dae41732650568af545134ee08a3c0392dbefc8096ae177c',
      description: 'The hash of the operational certificate of the block producer',
    }),
    t.Null(),
  ]),
  op_cert_counter: t.Union([
    t.String({
      example: '18',
      description: 'The value of the counter used to produce the operational certificate',
    }),
    t.Null(),
  ]),
  previous_block: t.Union([
    t.String({
      example: '43ebccb3ac72c7cebd0d9b755a4b08412c9f5dcb81b8a0ad1e3c197d29d47b05',
      description: 'Hash of the previous block',
    }),
    t.Null(),
  ]),
  next_block: t.Union([
    t.String({
      example: '8367f026cf4b03e116ff8ee5daf149b55ba5a6ec6dec04803b8dc317721d15fa',
      description: 'Hash of the next block',
    }),
    t.Null(),
  ]),
  confirmations: t.Integer({
    maximum: 9007199254740991,
    example: 4698,
    description: 'Number of block confirmations',
  }),
})

export const BlockContentTxsSchema = t.Array(t.String({ description: 'Hash of the transaction' }), {
  example: [
    '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
    '4eef6bb7755d8afbeac526b799f3e32a624691d166657e9d862aaeb66682c036',
    '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
    'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
  ],
})

export const BlockContentTxsCborSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction' }),
    cbor: t.String({ description: 'CBOR representation of the transaction data' }),
  }),
  {
    example: [
      {
        tx_hash: '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
        cbor: 'a10081825820cccfe2be401c85342497f6e1e4a241629790b0fb7f2af5f18441779d11f25b1f5840c38a93d63faac9335ecc2f24ead7ca2d46a6637f354ee707bb06eb8192af2fa6a676fb72f8772cd1c42b491ec6dfc798c76b61c55dc4eecab362e71ffab26305',
      },
      {
        tx_hash: '4eef6bb7755d8afbeac526b799f3e32a624691d166657e9d862aaeb66682c036',
        cbor: 'bb06eb8192af2fa6a676fb72f8772cd1c42b491ec6dfc798c76b61c55dc4eecab362e71ffab26305',
      },
    ],
  },
)

export const BlockContentArraySchema = t.Array(BlockContentSchema)

export const BlockContentAddressesSchema = t.Array(
  t.Object({
    address: t.String({ description: 'Address that was affected in the specified block' }),
    transactions: t.Array(t.Object({ tx_hash: t.String() }), {
      description:
        'List of transactions containing the address either in their inputs or outputs. Sorted by transaction index within a block, ascending.',
    }),
  }),
  {
    example: [
      {
        address:
          'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
        transactions: [
          { tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0' },
        ],
      },
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        transactions: [
          { tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157d0' },
        ],
      },
    ],
  },
)

export const GenesisContentSchema = t.Object({
  active_slots_coefficient: t.Number({
    example: 0.05,
    description: 'The proportion of slots in which blocks should be issued',
  }),
  update_quorum: t.Integer({
    maximum: 9007199254740991,
    example: 5,
    description: 'Determines the quorum needed for votes on the protocol parameter updates',
  }),
  max_lovelace_supply: t.String({
    example: '45000000000000000',
    description: 'The total number of lovelace in the system',
  }),
  network_magic: t.Integer({
    maximum: 9007199254740991,
    example: 764824073,
    description: 'Network identifier',
  }),
  epoch_length: t.Integer({
    maximum: 9007199254740991,
    example: 432000,
    description: 'Number of slots in an epoch',
  }),
  system_start: t.Integer({
    maximum: 9007199254740991,
    example: 1506203091,
    description: 'Time of slot 0 in UNIX time',
  }),
  slots_per_kes_period: t.Integer({
    maximum: 9007199254740991,
    example: 129600,
    description: 'Number of slots in an KES period',
  }),
  slot_length: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Duration of one slot in seconds',
  }),
  max_kes_evolutions: t.Integer({
    maximum: 9007199254740991,
    example: 62,
    description:
      'The maximum number of time a KES key can be evolved before a pool operator must create a new operational certificate',
  }),
  security_param: t.Integer({
    maximum: 9007199254740991,
    example: 2160,
    description: 'Security parameter k',
  }),
})

export const CommitteeSchema = t.Object(
  {
    gov_action_id: t.Union([
      t.String({
        description:
          'CIP-129 Governance Action Identifier of the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
      }),
      t.Null(),
    ]),
    proposal_tx_hash: t.Union([
      t.String({
        description:
          'Hash of the transaction containing the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
      }),
      t.Null(),
    ]),
    proposal_index: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Index of the proposal within its transaction. `null` for the Conway-genesis committee.',
      }),
      t.Null(),
    ]),
    is_dissolved: t.Boolean({
      description:
        'True iff an enacted `NoConfidence` governance action has dissolved this committee.',
    }),
    quorum: t.Object(
      {
        numerator: t.Integer({ maximum: 9007199254740991 }),
        denominator: t.Integer({ maximum: 9007199254740991 }),
      },
      { description: 'Voting threshold of the committee.' },
    ),
    members: t.Array(
      t.Object({
        cc_cold_id: t.String({
          description: 'CIP-129 bech32 encoded cold credential (`cc_cold1...`).',
        }),
        cc_cold_hex: t.String({ description: 'Hex of the raw 28-byte cold key/script hash.' }),
        cc_cold_has_script: t.Boolean(),
        cc_hot_id: t.Union([
          t.String({
            description:
              'CIP-129 bech32 encoded current hot credential (`cc_hot1...`). `null` unless `status` is `authorized`.',
          }),
          t.Null(),
        ]),
        cc_hot_hex: t.Union([t.String(), t.Null()]),
        cc_hot_has_script: t.Union([t.Boolean(), t.Null()]),
        status: t.UnionEnum(['authorized', 'not_authorized', 'resigned'], {
          description:
            "`authorized` — member has a currently active hot key. `not_authorized` — member has never authorized a hot key. `resigned` — member's most recent on-chain event is a resignation certificate.",
          default: undefined,
        }),
        expiration_epoch: t.Integer({
          maximum: 9007199254740991,
          description: "Epoch at which this member's term expires.",
        }),
      }),
      { description: 'Members of the committee.' },
    ),
  },
  {
    example: {
      proposal_tx_hash: null,
      proposal_index: null,
      gov_action_id: null,
      is_dissolved: false,
      quorum: { numerator: 2, denominator: 3 },
      members: [
        {
          cc_cold_id: 'cc_cold1zgkfeeu07qq9smfqfn0nrf2cqgr5x6jpu8x6lxgxay85t6cmt54xz',
          cc_cold_hex: '12c9ce78ff8005436901336f8d2ac0411a1b520f0e6d7e6066907a2f',
          cc_cold_has_script: false,
          cc_hot_id: 'cc_hot1qf4xq9mlra5j68w8zjz2lvf3kc3rtsdtu98ka7zx4u6jvqyy39ww0',
          cc_hot_hex: '0269808bbf8fb495a3b8e290a5f626362236c1abf853eddf08d79a930',
          cc_hot_has_script: false,
          status: 'authorized',
          expiration_epoch: 580,
        },
        {
          cc_cold_id: 'cc_cold1zgxxx2trz0vyl5ksetnsrct5n5gznn3jmkj6dlpu4lz6lecz5h',
          cc_cold_hex: '8cc6529626c4c9fa5a195ce03c2e93a204e7193b76967e8794fc59d6',
          cc_cold_has_script: false,
          cc_hot_id: null,
          cc_hot_hex: null,
          cc_hot_has_script: null,
          status: 'not_authorized',
          expiration_epoch: 580,
        },
      ],
    },
  },
)

export const CommitteeVotesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the vote transaction.' }),
    voter_hot_id: t.String({
      description:
        'CIP-129 bech32 encoded hot credential of the committee member that cast this vote (`cc_hot1...`).',
    }),
    proposal_id: t.String({
      description: 'CIP-129 Governance Action Identifier of the proposal being voted on.',
    }),
    proposal_tx_hash: t.String({ description: 'Hash of the proposal transaction.' }),
    proposal_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the proposal within its transaction.',
    }),
    governance_type: t.UnionEnum(
      [
        'hard_fork_initiation',
        'new_committee',
        'new_constitution',
        'info_action',
        'no_confidence',
        'parameter_change',
        'treasury_withdrawals',
      ],
      { description: 'Type of the governance action being voted on.', default: undefined },
    ),
    vote: t.UnionEnum(['yes', 'no', 'abstain'], {
      description: 'The Vote. Can be one of yes, no, abstain.',
      default: undefined,
    }),
    metadata_url: t.Union([
      t.String({
        description:
          'Voting anchor URL — pointer to the off-chain rationale published by the voter.',
      }),
      t.Null(),
    ]),
    metadata_hash: t.Union([
      t.String({ description: 'Hex hash of the off-chain anchor document.' }),
      t.Null(),
    ]),
    block_height: t.Integer({
      maximum: 9007199254740991,
      description: 'Block height of the vote transaction.',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time of the vote transaction.',
    }),
  }),
  {
    example: [
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        voter_hot_id: 'cc_hot1qf4xq9mlra5j68w8zjz2lvf3kc3rtsdtu98ka7zx4u6jvqyy39ww0',
        proposal_id: 'gov_action1k2jertppnnndejjcglszfqq4yzw8evzrd2nt66rr6rqlz54xp0zsq05ecsn',
        proposal_tx_hash: 'b2a591ac219ce6dcca5847e0248015209c7cb0436aa6bd6863d0c1f152a60bc5',
        proposal_index: 0,
        governance_type: 'parameter_change',
        vote: 'yes',
        metadata_url: 'https://my.cc-member/rationale.jsonld',
        metadata_hash: 'a4b7d5d34f5d8c5b71a0a5c34b7e7f8a3d2e1c0b9a8f7e6d5c4b3a2918f7e6d5',
        block_height: 11045358,
        block_time: 1746037200,
      },
      {
        tx_hash: '8a91b32ec2a7bdfde2ab7a1bc5e4d3a2f1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6',
        voter_hot_id: 'cc_hot1qf4xq9mlra5j68w8zjz2lvf3kc3rtsdtu98ka7zx4u6jvqyy39ww0',
        proposal_id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
        proposal_tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        proposal_index: 1,
        governance_type: 'new_constitution',
        vote: 'abstain',
        metadata_url: null,
        metadata_hash: null,
        block_height: 11045890,
        block_time: 1746070800,
      },
    ],
  },
)

export const DrepsSchema = t.Array(
  t.Object({
    drep_id: t.String({ description: 'The Bech32 encoded DRep address' }),
    hex: t.String({ description: 'The raw bytes of the DRep' }),
    amount: t.String({ description: 'The total amount of voting power this DRep is delegated.' }),
    has_script: t.Boolean({
      description: "Flag indicating whether this DRep's credential is a script hash",
    }),
    retired: t.Boolean({
      description:
        'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
    }),
    expired: t.Boolean({
      description:
        'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
    }),
    last_active_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Epoch of the most recent action - registration, update, deregistration or voting',
      }),
      t.Null(),
    ]),
    metadata: t.Union([
      t.Object(
        {
          url: t.String({
            example: 'https://stakenuts.com/drep.json',
            description: 'URL to the drep metadata',
          }),
          hash: t.String({
            example: '69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c',
            description: 'Hash of the metadata file',
          }),
          json_metadata: t.Union(
            [
              t.String(),
              t.Object({}),
              t.Array(t.Unknown()),
              t.Integer({ maximum: 9007199254740991 }),
              t.Number(),
              t.Boolean(),
              t.Null(),
            ],
            { description: 'Content of the JSON metadata (validated CIP-119)' },
          ),
          bytes: t.Union([t.String({ description: 'Content of the metadata (raw)' }), t.Null()]),
          error: t.Optional(
            t.Object(
              {
                code: t.UnionEnum(
                  [
                    'HASH_MISMATCH',
                    'CONNECTION_ERROR',
                    'HTTP_RESPONSE_ERROR',
                    'DECODE_ERROR',
                    'SIZE_EXCEEDED',
                    'UNKNOWN_ERROR',
                  ],
                  { description: 'Stable machine-readable error code.', default: undefined },
                ),
                message: t.String({ description: 'Human-readable description of the error.' }),
              },
              { description: 'Present when metadata could not be fetched or validated.' },
            ),
          ),
        },
        {
          description:
            "Off-chain metadata associated with the DRep's latest registration.\n`null` when the DRep has no registration anchor (e.g. special DReps such as\n`drep_always_abstain` / `drep_always_no_confidence`). When an anchor exists but\nthe off-chain content could not be fetched or validated, `error` is populated and\n`json_metadata` / `bytes` are `null`.\n",
        },
      ),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        drep_id: 'drep1mvdu8slennngja7w4un6knwezufra70887zuxpprd64jxfveahn',
        hex: 'db1bc3c3f99ce68977ceaf27ab4dd917123ef9e73f85c304236eab23',
        amount: '2000000',
        has_script: false,
        retired: false,
        expired: false,
        last_active_epoch: 509,
        metadata: {
          url: 'https://aaa.xyz/drep.json',
          hash: 'a14a5ad4f36bddc00f92ddb39fd9ac633c0fd43f8bfa57758f9163d10ef916de',
          json_metadata: {
            '@context': {
              CIP100: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0100/README.md#',
              CIP119: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0119/README.md#',
            },
            hashAlgorithm: 'blake2b-256',
            body: {
              givenName: 'Ryan Williams',
              objectives: 'Buy myself an island.',
              motivations: 'I really would like to own an island.',
              qualifications: 'I have my 100m swimming badge.',
            },
          },
          bytes: '\\x7b0a20202240636f6e74657874223a...',
        },
      },
      {
        drep_id: 'drep1cxayn4fgy27yaucvhamsvqj3v6835mh3tjjx6x8hdnr4',
        hex: 'c1ba49d52822bc4ef30cbf77060251668f1a6ef15ca46d18f76cc758',
        amount: '0',
        has_script: false,
        retired: true,
        expired: false,
        last_active_epoch: 480,
        metadata: null,
      },
    ],
  },
)

export const DrepSchema = t.Object(
  {
    drep_id: t.String({ description: 'Bech32 encoded DRep address' }),
    hex: t.String({ description: 'The raw bytes of the DRep' }),
    amount: t.String({ description: 'The total amount of voting power this DRep is delegated.' }),
    active: t.Boolean({ description: 'Registration state of the DRep', deprecated: true }),
    active_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Epoch of the most recent registration',
        deprecated: true,
      }),
      t.Null(),
    ]),
    has_script: t.Boolean({
      description: "Flag indicating whether this DRep's credential is a script hash",
    }),
    retired: t.Boolean({
      description:
        'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
    }),
    expired: t.Boolean({
      description:
        'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
    }),
    last_active_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Epoch of the most recent action - registration, update, deregistration or voting',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      drep_id: 'drep15cfxz9exyn5rx0807zvxfrvslrjqfchrd4d47kv9e0f46uedqtc',
      hex: 'a61261172624e8333ceff098648d90f8e404e2e36d5b5f5985cbd35d',
      amount: '2000000',
      active: true,
      active_epoch: 420,
      has_script: true,
      last_active_epoch: 509,
      retired: false,
      expired: false,
    },
  },
)

export const DrepDelegatorsSchema = t.Array(
  t.Object({
    address: t.String({ description: 'Bech32 encoded stake addresses' }),
    amount: t.String({ description: 'Currently delegated amount' }),
  }),
  {
    example: [
      {
        address: 'stake1ux4vspfvwuus9uwyp5p3f0ky7a30jq5j80jxse0fr7pa56sgn8kha',
        amount: '1137959159981411',
      },
      {
        address: 'stake1uylayej7esmarzd4mk4aru37zh9yz0luj3g9fsvgpfaxulq564r5u',
        amount: '16958865648',
      },
      {
        address: 'stake1u8lr2pnrgf8f7vrs9lt79hc3sxm8s2w4rwvgpncks3axx6q93d4ck',
        amount: '18605647',
      },
    ],
  },
)

export const DrepMetadataSchema = t.Object(
  {
    drep_id: t.String({ description: 'Bech32 encoded addresses' }),
    hex: t.String({ description: 'The raw bytes of the DRep' }),
    url: t.String({
      example: 'https://stakenuts.com/drep.json',
      description: 'URL to the drep metadata',
    }),
    hash: t.String({
      example: '69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"',
      description: 'Hash of the metadata file',
    }),
    json_metadata: t.Union(
      [
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.Boolean(),
        t.Null(),
      ],
      { description: 'Content of the JSON metadata (validated CIP-119)' },
    ),
    bytes: t.Union([t.String({ description: 'Content of the metadata (raw)' }), t.Null()]),
    error: t.Optional(
      t.Object(
        {
          code: t.UnionEnum(
            [
              'HASH_MISMATCH',
              'CONNECTION_ERROR',
              'HTTP_RESPONSE_ERROR',
              'DECODE_ERROR',
              'SIZE_EXCEEDED',
              'UNKNOWN_ERROR',
            ],
            { description: 'Stable machine-readable error code.', default: undefined },
          ),
          message: t.String({ description: 'Human-readable description of the error.' }),
        },
        { description: 'Present when metadata could not be fetched or validated.' },
      ),
    ),
  },
  {
    example: {
      drep_id: 'drep15cfxz9exyn5rx0807zvxfrvslrjqfchrd4d47kv9e0f46uedqtc',
      hex: 'a61261172624e8333ceff098648d90f8e404e2e36d5b5f5985cbd35d',
      url: 'https://aaa.xyz/drep.json',
      hash: 'a14a5ad4f36bddc00f92ddb39fd9ac633c0fd43f8bfa57758f9163d10ef916de',
      json_metadata: {
        '@context': {
          CIP100: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0100/README.md#',
          CIP119: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0119/README.md#',
          hashAlgorithm: 'CIP100:hashAlgorithm',
          body: {
            '@id': 'CIP119:body',
            '@context': {
              references: {
                '@id': 'CIP119:references',
                '@container': '@set',
                '@context': {
                  GovernanceMetadata: 'CIP100:GovernanceMetadataReference',
                  Other: 'CIP100:OtherReference',
                  label: 'CIP100:reference-label',
                  uri: 'CIP100:reference-uri',
                },
              },
              paymentAddress: 'CIP119:paymentAddress',
              givenName: 'CIP119:givenName',
              image: {
                '@id': 'CIP119:image',
                '@context': { ImageObject: 'https://schema.org/ImageObject' },
              },
              objectives: 'CIP119:objectives',
              motivations: 'CIP119:motivations',
              qualifications: 'CIP119:qualifications',
            },
          },
        },
        hashAlgorithm: 'blake2b-256',
        body: {
          paymentAddress:
            'addr1q86dnpkva4mm859c8ur7tjxn57zgsu6vg8pdetkdve3fsacnq7twy06u2ev5759vutpjgzfryx0ud8hzedhzerava35qwh3x34',
          givenName: 'Ryan Williams',
          image: {
            '@type': 'ImageObject',
            contentUrl: 'https://avatars.githubusercontent.com/u/44342099?v=4',
            sha256: '2a21e4f7b20c8c72f573707b068fb8fc6d8c64d5035c4e18ecae287947fe2b2e',
          },
          objectives: 'Buy myself an island.',
          motivations: 'I really would like to own an island.',
          qualifications:
            'I have my 100m swimming badge, so I would be qualified to be able to swim around island.',
          references: [
            {
              '@type': 'Other',
              label: 'A cool island for Ryan',
              uri: "https://www.google.com/maps/place/World's+only+5th+order+recursive+island/@62.6511465,-97.7946829,15.75z/data=!4m14!1m7!3m6!1s0x5216a167810cee39:0x11431abdfe4c7421!2sWorld's+only+5th+order+recursive+island!8m2!3d62.651114!4d-97.7872244!16s%2Fg%2F11spwk2b6n!3m5!1s0x5216a167810cee39:0x11431abdfe4c7421!8m2!3d62.651114!4d-97.7872244!16s%2Fg%2F11spwk2b6n?authuser=0&entry=ttu",
            },
            { '@type': 'Link', label: "Ryan's Twitter", uri: 'https://twitter.com/Ryun1_' },
          ],
        },
      },
      bytes:
        '\\x7b0a20202240636f6e74657874223a207b0a2020202022406c616e6775616765223a2022656e2d7573222c0a2020202022434950313030223a202268747470733a2f2f6769746875622e636f6d2f63617264616e6f2d666f756e646174696f6e2f434950732f626c6f622f6d61737465722f4349502d303130302f524541444d452e6',
    },
  },
)

export const DrepUpdatesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Transaction ID' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the update transaction.',
    }),
    action: t.UnionEnum(['registered', 'deregistered', 'updated'], {
      description: 'Action in the certificate',
      default: undefined,
    }),
    deposit: t.Union([
      t.String({
        description:
          'Deposit in Lovelaces paid at this registration. `null` on `deregistered` and `updated` rows.',
      }),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        tx_hash: 'f4097fbdb87ab7c7ab44b30d4e2b81713a058488975d1ab8b05c381dd946a393',
        cert_index: 0,
        action: 'registered',
        deposit: '500000000',
      },
      {
        tx_hash: 'dd3243af975be4b5bedce4e5f5b483b2386d5ad207d05e0289c1df0eb261447e',
        cert_index: 0,
        action: 'deregistered',
        deposit: null,
      },
    ],
  },
)

export const DrepVotesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the vote transaction.' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the vote transaction.',
    }),
    proposal_id: t.String({
      description: 'Governance Action Identifier (CIP-0129) of the proposal being voted on.',
    }),
    proposal_tx_hash: t.String({ description: 'Hash of the proposal transaction.' }),
    proposal_cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the proposal transaction.',
    }),
    vote: t.UnionEnum(['yes', 'no', 'abstain'], {
      description: 'The Vote. Can be one of yes, no, abstain.',
      default: undefined,
    }),
  }),
  {
    example: [
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        cert_index: 2,
        proposal_id: 'gov_action1k2jertppnnndejjcglszfqq4yzw8evzrd2nt66rr6rqlz54xp0zsq05ecsn',
        proposal_tx_hash: 'b2a591ac219ce6dcca5847e0248015209c7cb0436aa6bd6863d0c1f152a60bc5',
        proposal_cert_index: 0,
        vote: 'yes',
      },
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        cert_index: 3,
        proposal_id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
        proposal_tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        proposal_cert_index: 1,
        vote: 'abstain',
      },
    ],
  },
)

export const ProposalsSchema = t.Array(
  t.Object({
    id: t.String({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: t.String({ description: 'Hash of the proposal transaction.' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the proposal transaction.',
    }),
    governance_type: t.UnionEnum(
      [
        'hard_fork_initiation',
        'new_committee',
        'new_constitution',
        'info_action',
        'no_confidence',
        'parameter_change',
        'treasury_withdrawals',
      ],
      { description: 'Type of proposal.', default: undefined },
    ),
  }),
  {
    example: [
      {
        id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
        tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        cert_index: 1,
        governance_type: 'treasury_withdrawals',
      },
      {
        id: 'gov_action1zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3zyx3',
        tx_hash: '71317e951b20aa46e9fbf45a46a6e950d5723a481225519655bf6c60',
        cert_index: 4,
        governance_type: 'no_confidence',
      },
    ],
  },
)

export const ProposalSchema = t.Object(
  {
    id: t.String({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: t.String({ description: 'Hash of the proposal transaction.' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the proposal transaction.',
    }),
    governance_type: t.UnionEnum(
      [
        'hard_fork_initiation',
        'new_committee',
        'new_constitution',
        'info_action',
        'no_confidence',
        'parameter_change',
        'treasury_withdrawals',
      ],
      { description: 'Type of proposal.', default: undefined },
    ),
    governance_description: t.Union([
      t.Object(
        {},
        {
          description:
            'An object describing the content of this GovActionProposal in a readable way.',
        },
      ),
      t.Null(),
    ]),
    deposit: t.String({ description: 'The deposit amount paid for this proposal.' }),
    return_address: t.String({
      description:
        'Bech32 stake address of the reward address to receive the deposit when it is repaid.',
    }),
    ratified_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The epoch at which the proposal was ratified. Null if the proposal has not been ratified.',
      }),
      t.Null(),
    ]),
    enacted_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The epoch at which the proposal was enacted. Null if the proposal has not been enacted.',
      }),
      t.Null(),
    ]),
    dropped_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The epoch at which the proposal was dropped. A proposal is dropped if it expires or if any of its dependencies expire.',
      }),
      t.Null(),
    ]),
    expired_epoch: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The epoch at which the proposal expired. Null if the proposal has not expired.',
      }),
      t.Null(),
    ]),
    expiration: t.Integer({
      maximum: 9007199254740991,
      description: 'The epoch at which this governance action will expire.',
    }),
  },
  {
    example: {
      id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
      tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
      cert_index: 1,
      governance_type: 'treasury_withdrawals',
      deposit: '12000',
      return_address: 'stake_test1urd3hs7rlxwwdzthe6hj026dmyt3y0heuulctscyydh2kgck6nkmz',
      governance_description: { tag: 'InfoAction' },
      ratified_epoch: null,
      enacted_epoch: 123,
      dropped_epoch: null,
      expired_epoch: null,
      expiration: 120,
    },
  },
)

export const ProposalParametersSchema = t.Object({
  id: t.String({ description: 'Governance Action Identifier (CIP-0129)' }),
  tx_hash: t.String({
    description: 'Off-chain metadata of a proposal with a specific transaction hash',
  }),
  cert_index: t.Integer({
    maximum: 9007199254740991,
    description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
  }),
  parameters: t.Object({
    epoch: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 225, description: 'Epoch number' }),
        t.Null(),
      ]),
    ),
    min_fee_a: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 44,
        description: 'The linear factor for the minimum fee calculation for given epoch',
      }),
      t.Null(),
    ]),
    min_fee_b: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 155381,
        description: 'The constant factor for the minimum fee calculation',
      }),
      t.Null(),
    ]),
    max_block_size: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 65536,
        description: 'Maximum block body size in Bytes',
      }),
      t.Null(),
    ]),
    max_tx_size: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 16384,
        description: 'Maximum transaction size',
      }),
      t.Null(),
    ]),
    max_block_header_size: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1100,
        description: 'Maximum block header size',
      }),
      t.Null(),
    ]),
    key_deposit: t.Union([
      t.String({
        example: '2000000',
        description: 'The amount of a key registration deposit in Lovelaces',
      }),
      t.Null(),
    ]),
    pool_deposit: t.Union([
      t.String({
        example: '500000000',
        description: 'The amount of a pool registration deposit in Lovelaces',
      }),
      t.Null(),
    ]),
    e_max: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 18,
        description: 'Epoch bound on pool retirement',
      }),
      t.Null(),
    ]),
    n_opt: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'Desired number of pools',
      }),
      t.Null(),
    ]),
    a0: t.Union([t.Number({ example: 0.3, description: 'Pool pledge influence' }), t.Null()]),
    rho: t.Union([t.Number({ example: 0.003, description: 'Monetary expansion' }), t.Null()]),
    tau: t.Union([t.Number({ example: 0.2, description: 'Treasury expansion' }), t.Null()]),
    decentralisation_param: t.Union([
      t.Number({ example: 0.5, description: 'Percentage of blocks produced by federated nodes' }),
      t.Null(),
    ]),
    extra_entropy: t.Union([
      t.String({ example: null, description: 'Seed for extra entropy' }),
      t.Null(),
    ]),
    protocol_major_ver: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Accepted protocol major version',
      }),
      t.Null(),
    ]),
    protocol_minor_ver: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Accepted protocol minor version',
      }),
      t.Null(),
    ]),
    min_utxo: t.Union([
      t.String({ example: '1000000', description: 'Minimum UTXO value' }),
      t.Null(),
    ]),
    min_pool_cost: t.Union([
      t.String({ example: '340000000', description: 'Minimum stake cost forced on the pool' }),
      t.Null(),
    ]),
    cost_models: t.Union([
      t.Object(
        {},
        {
          example: { PlutusV1: [197209, 0], PlutusV2: [197209, 0] },
          description: 'Cost models parameters for Plutus Core scripts in raw list form',
        },
      ),
      t.Null(),
    ]),
    price_mem: t.Union([
      t.Number({ example: 0.0577, description: 'The per word cost of script memory usage' }),
      t.Null(),
    ]),
    price_step: t.Union([
      t.Number({ example: 0.0000721, description: 'The cost of script execution step usage' }),
      t.Null(),
    ]),
    max_tx_ex_mem: t.Union([
      t.String({
        example: '10000000',
        description:
          'The maximum number of execution memory allowed to be used in a single transaction',
      }),
      t.Null(),
    ]),
    max_tx_ex_steps: t.Union([
      t.String({
        example: '10000000000',
        description:
          'The maximum number of execution steps allowed to be used in a single transaction',
      }),
      t.Null(),
    ]),
    max_block_ex_mem: t.Union([
      t.String({
        example: '50000000',
        description: 'The maximum number of execution memory allowed to be used in a single block',
      }),
      t.Null(),
    ]),
    max_block_ex_steps: t.Union([
      t.String({
        example: '40000000000',
        description: 'The maximum number of execution steps allowed to be used in a single block',
      }),
      t.Null(),
    ]),
    max_val_size: t.Union([
      t.String({ example: '5000', description: 'The maximum Val size' }),
      t.Null(),
    ]),
    collateral_percent: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description:
          'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
      }),
      t.Null(),
    ]),
    max_collateral_inputs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The maximum number of collateral inputs allowed in a transaction',
      }),
      t.Null(),
    ]),
    coins_per_utxo_size: t.Union([
      t.String({
        example: '34482',
        description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
      }),
      t.Null(),
    ]),
    coins_per_utxo_word: t.Union([
      t.String({
        example: '34482',
        description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    pvt_motion_no_confidence: t.Union([
      t.Number({
        description: 'Pool Voting threshold for motion of no-confidence. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    pvt_committee_normal: t.Union([
      t.Number({
        description:
          'Pool Voting threshold for new committee/threshold (normal state). New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    pvt_committee_no_confidence: t.Union([
      t.Number({
        description:
          'Pool Voting threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    pvt_hard_fork_initiation: t.Union([
      t.Number({
        description: 'Pool Voting threshold for hard-fork initiation. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_motion_no_confidence: t.Union([
      t.Number({
        description: 'DRep Vote threshold for motion of no-confidence. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_committee_normal: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for new committee/threshold (normal state). New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_committee_no_confidence: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_update_to_constitution: t.Union([
      t.Number({
        description: 'DRep Vote threshold for update to the Constitution. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_hard_fork_initiation: t.Union([
      t.Number({
        description: 'DRep Vote threshold for hard-fork initiation. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_p_p_network_group: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for protocol parameter changes, network group. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_p_p_economic_group: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for protocol parameter changes, economic group. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_p_p_technical_group: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for protocol parameter changes, technical group. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_p_p_gov_group: t.Union([
      t.Number({
        description:
          'DRep Vote threshold for protocol parameter changes, governance group. New in 13.2-Conway.',
      }),
      t.Null(),
    ]),
    dvt_treasury_withdrawal: t.Union([
      t.Number({ description: 'DRep Vote threshold for treasury withdrawal. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    committee_min_size: t.Union([
      t.String({ description: 'Minimal constitutional committee size. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    committee_max_term_length: t.Union([
      t.String({ description: 'Constitutional committee term limits. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    gov_action_lifetime: t.Union([
      t.String({ description: 'Governance action expiration. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    gov_action_deposit: t.Union([
      t.String({ description: 'Governance action deposit. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    drep_deposit: t.Union([
      t.String({ description: 'DRep deposit amount. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    drep_activity: t.Union([
      t.String({ description: 'DRep activity period. New in 13.2-Conway.' }),
      t.Null(),
    ]),
    pvtpp_security_group: t.Union([
      t.Number({
        description:
          'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    pvt_p_p_security_group: t.Union([
      t.Number({
        description: 'Pool Voting threshold for security-relevant protocol parameters changes.',
      }),
      t.Null(),
    ]),
    min_fee_ref_script_cost_per_byte: t.Union([t.Number(), t.Null()]),
  }),
})

export const ProposalWithdrawalsSchema = t.Array(
  t.Object({
    stake_address: t.String({
      example: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
      description: 'Bech32 stake address',
    }),
    amount: t.String({ description: 'Withdrawal amount in Lovelaces' }),
  }),
  {
    example: [
      {
        stake_address: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
        amount: '454541212442',
      },
      {
        stake_address: 'stake1xx2g2c9dx2nhhehyrezyxpkstoppcqmu9hk63qgfkccw5rqttygt2',
        amount: '97846969',
      },
    ],
  },
)

export const ProposalVotesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the voting transaction.' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the voting transaction.',
    }),
    voter_role: t.UnionEnum(['constitutional_committee', 'drep', 'spo'], {
      description: 'The role of the voter. Can be one of constitutional_committee, drep, spo.',
      default: undefined,
    }),
    voter: t.String({
      description:
        'The actual voter. CIP-129 Bech32 identifier: `drep1...`, `pool1...` or `cc_hot1...`.',
    }),
    vote: t.UnionEnum(['yes', 'no', 'abstain'], {
      description: 'The Vote. Can be one of yes, no, abstain.',
      default: undefined,
    }),
    counted: t.Boolean({
      description:
        "Whether the vote counts toward the proposal's tally. Only the voter's latest vote counts, and a DRep vote stops counting if the DRep deregisters while the proposal is still live.",
    }),
  }),
  {
    example: [
      {
        tx_hash: '144a086c58a7b7324fba98be44a9c1560f78970ec777ede701d097936591aa4b',
        cert_index: 0,
        voter_role: 'drep',
        voter: 'drep1mvdu8slennngja7w4un6knwezufra70887zuxpprd64jxfveahn',
        vote: 'no',
        counted: false,
      },
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        cert_index: 2,
        voter_role: 'drep',
        voter: 'drep1mvdu8slennngja7w4un6knwezufra70887zuxpprd64jxfveahn',
        vote: 'yes',
        counted: true,
      },
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        cert_index: 3,
        voter_role: 'constitutional_committee',
        voter: 'cc_hot1q0wzkpcxzzfs4mf4yk6yx7d075vqtyx2tnxsr256he6gnwq6yfy5w',
        vote: 'abstain',
        counted: true,
      },
    ],
  },
)

export const ProposalMetadataSchema = t.Object(
  {
    id: t.String({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: t.String({
      description: 'Off-chain metadata of a proposal with a specific transaction hash',
    }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
    }),
    url: t.String({
      example: 'https://abc.xyz/gov.json',
      description: 'URL to the proposal metadata',
    }),
    hash: t.String({
      example: '69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"',
      description: 'Hash of the metadata file',
    }),
    json_metadata: t.Union(
      [
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.Boolean(),
        t.Null(),
      ],
      { description: 'Content of the JSON metadata (validated CIP-108)' },
    ),
    bytes: t.String({ description: 'Content of the metadata (raw)' }),
  },
  {
    example: {
      id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
      tx_hash: '257d75c8ddb0434e9b63e29ebb6241add2b835a307aa33aedba2effe09ed4ec8',
      cert_index: 2,
      url: 'https://raw.githubusercontent.com/carloslodelar/proposals/main/pv10.json',
      hash: 'ffa226f3863aca006172d559cf46bb8b883a47233962ae2fc94c158d7de6fa81',
      json_metadata: {
        body: {
          title: 'Hardfork to Protocol version 10',
          abstract: "Let's have sanchoNet in full governance as soon as possible",
          rationale: "Let's keep testing stuff",
          motivation: 'PV9 is not as fun as PV10',
          references: [{ uri: '', '@type': 'Other', label: 'Hardfork to PV10' }],
        },
        authors: [
          {
            name: 'Carlos',
            witness: {
              publicKey: '7ea09a34aebb13c9841c71397b1cabfec5ddf950405293dee496cac2f437480a',
              signature:
                'a476985b4cc0d457f247797611799a6f6a80fc8cb7ec9dcb5a8223888d0618e30de165f3d869c4a0d9107d8a5b612ad7c5e42441907f5b91796f0d7187d64a01',
              witnessAlgorithm: 'ed25519',
            },
          },
        ],
        '@context': {
          body: {
            '@id': 'CIP108:body',
            '@context': {
              title: 'CIP108:title',
              abstract: 'CIP108:abstract',
              rationale: 'CIP108:rationale',
              motivation: 'CIP108:motivation',
              references: {
                '@id': 'CIP108:references',
                '@context': {
                  uri: 'CIP100:reference-uri',
                  Other: 'CIP100:OtherReference',
                  label: 'CIP100:reference-label',
                  referenceHash: {
                    '@id': 'CIP108:referenceHash',
                    '@context': {
                      hashDigest: 'CIP108:hashDigest',
                      hashAlgorithm: 'CIP100:hashAlgorithm',
                    },
                  },
                  GovernanceMetadata: 'CIP100:GovernanceMetadataReference',
                },
                '@container': '@set',
              },
            },
          },
          CIP100: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0100/README.md#',
          CIP108: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0108/README.md#',
          authors: {
            '@id': 'CIP100:authors',
            '@context': {
              name: 'http://xmlns.com/foaf/0.1/name',
              witness: {
                '@id': 'CIP100:witness',
                '@context': {
                  publicKey: 'CIP100:publicKey',
                  signature: 'CIP100:signature',
                  witnessAlgorithm: 'CIP100:witnessAlgorithm',
                },
              },
            },
            '@container': '@set',
          },
          '@language': 'en-us',
          hashAlgorithm: 'CIP100:hashAlgorithm',
        },
        hashAlgorithm: 'blake2b-256',
      },
      bytes:
        '\\x7b0a20202240636f6e74657874223a207b0a2020202022406c616e6775616765223a2022656e2d7573222c0a2020202022434950313030223a202268747470733a2f2f6769746875622e636f6d2f63617264616e6f2d666f756e646174696f6e2f434950732f626c6f622f6d61737465722f4349502d303130302f524541444d452e6d6423222c0a2020202022434950313038223a202268747470733a2f2f6769746875622e636f6d2f63617264616e6f2d666f756e646174696f6e2f434950732f626c6f622f6d61737465722f4349502d303130382f524541444d452e6d6423222c0a202020202268617368416c676f726974686d223a20224349503130303a68617368416c676f726974686d222c0a2020202022626f6479223a207b0a20202020202022406964223a20224349503130383a626f6479222c0a2020202020202240636f6e74657874223a207b0a2020202020202020227265666572656e636573223a207b0a2020202020202020202022406964223a20224349503130383a7265666572656e636573222c0a202020202020202020202240636f6e7461696e6572223a202240736574222c0a202020202020202020202240636f6e74657874223a207b0a20202020202020202020202022476f7665726e616e63654d65746164617461223a20224349503130303a476f7665726e616e63654d657461646174615265666572656e6365222c0a202020202020202020202020224f74686572223a20224349503130303a4f746865725265666572656e6365222c0a202020202020202020202020226c6162656c223a20224349503130303a7265666572656e63652d6c6162656c222c0a20202020202020202020202022757269223a20224349503130303a7265666572656e63652d757269222c0a202020202020202020202020227265666572656e636548617368223a207b0a202020202020202020202020202022406964223a20224349503130383a7265666572656e636548617368222c0a20202020202020202020202020202240636f6e74657874223a207b0a202020202020202020202020202020202268617368446967657374223a20224349503130383a68617368446967657374222c0a202020202020202020202020202020202268617368416c676f726974686d223a20224349503130303a68617368416c676f726974686d220a20202020202020202020202020207d0a2020202020202020202020207d0a202020202020202020207d0a20202020202020207d2c0a2020202020202020227469746c65223a20224349503130383a7469746c65222c0a2020202020202020226162737472616374223a20224349503130383a6162737472616374222c0a2020202020202020226d6f7469766174696f6e223a20224349503130383a6d6f7469766174696f6e222c0a202020202020202022726174696f6e616c65223a20224349503130383a726174696f6e616c65220a2020202020207d0a202020207d2c0a2020202022617574686f7273223a207b0a20202020202022406964223a20224349503130303a617574686f7273222c0a2020202020202240636f6e7461696e6572223a202240736574222c0a2020202020202240636f6e74657874223a207b0a2020202020202020226e616d65223a2022687474703a2f2f786d6c6e732e636f6d2f666f61662f302e312f6e616d65222c0a2020202020202020227769746e657373223a207b0a2020202020202020202022406964223a20224349503130303a7769746e657373222c0a202020202020202020202240636f6e74657874223a207b0a202020202020202020202020227769746e657373416c676f726974686d223a20224349503130303a7769746e657373416c676f726974686d222c0a202020202020202020202020227075626c69634b6579223a20224349503130303a7075626c69634b6579222c0a202020202020202020202020227369676e6174757265223a20224349503130303a7369676e6174757265220a202020202020202020207d0a20202020202020207d0a2020202020207d0a202020207d0a20207d2c0a20202268617368416c676f726974686d223a2022626c616b6532622d323536222c0a202022626f6479223a207b0a20202020227469746c65223a202248617264666f726b20746f2050726f746f636f6c2076657273696f6e203130222c0a20202020226162737472616374223a20224c6574277320686176652073616e63686f4e657420696e2066756c6c20676f7665726e616e636520617320736f6f6e20617320706f737369626c65222c0a20202020226d6f7469766174696f6e223a2022505639206973206e6f742061732066756e2061732050563130222c0a2020202022726174696f6e616c65223a20224c65742773206b6565702074657374696e67207374756666222c0a20202020227265666572656e636573223a205b0a2020202020207b0a2020202020202020224074797065223a20224f74686572222c0a2020202020202020226c6162656c223a202248617264666f726b20746f2050563130222c0a202020202020202022757269223a2022220a2020202020207d0a202020205d0a20207d2c0a202022617574686f7273223a205b0a202020207b0a202020202020226e616d65223a20224361726c6f73222c0a202020202020227769746e657373223a207b0a2020202020202020227769746e657373416c676f726974686d223a202265643235353139222c0a2020202020202020227075626c69634b6579223a202237656130396133346165626231336339383431633731333937623163616266656335646466393530343035323933646565343936636163326634333734383061222c0a2020202020202020227369676e6174757265223a20226134373639383562346363306434353766323437373937363131373939613666366138306663386362376563396463623561383232333838386430363138653330646531363566336438363963346130643931303764386135623631326164376335653432343431393037663562393137393666306437313837643634613031220a2020202020207d0a202020207d0a20205d0a7d',
    },
  },
)

export const ProposalMetadataV2Schema = t.Object(
  {
    id: t.String({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: t.String({
      description: 'Off-chain metadata of a proposal with a specific transaction hash',
    }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
    }),
    url: t.String({
      example: 'https://abc.xyz/gov.json',
      description: 'URL to the proposal metadata',
    }),
    hash: t.String({
      example: '69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"',
      description: 'Hash of the metadata file',
    }),
    json_metadata: t.Union(
      [
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.Boolean(),
        t.Null(),
      ],
      { description: 'Content of the JSON metadata (validated CIP-108)' },
    ),
    bytes: t.Union([t.String({ description: 'Content of the metadata (raw)' }), t.Null()]),
    error: t.Optional(
      t.Object(
        {
          code: t.UnionEnum(
            [
              'HASH_MISMATCH',
              'CONNECTION_ERROR',
              'HTTP_RESPONSE_ERROR',
              'DECODE_ERROR',
              'SIZE_EXCEEDED',
              'UNKNOWN_ERROR',
            ],
            { description: 'Stable machine-readable error code.', default: undefined },
          ),
          message: t.String({ description: 'Human-readable description of the error.' }),
        },
        { description: 'Present when metadata could not be fetched or validated.' },
      ),
    ),
  },
  {
    example: {
      id: 'gov_action1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsq6dmejn',
      tx_hash: '257d75c8ddb0434e9b63e29ebb6241add2b835a307aa33aedba2effe09ed4ec8',
      cert_index: 2,
      url: 'https://raw.githubusercontent.com/carloslodelar/proposals/main/pv10.json',
      hash: 'ffa226f3863aca006172d559cf46bb8b883a47233962ae2fc94c158d7de6fa81',
      json_metadata: {
        body: {
          title: 'Hardfork to Protocol version 10',
          abstract: "Let's have sanchoNet in full governance as soon as possible",
          rationale: "Let's keep testing stuff",
          motivation: 'PV9 is not as fun as PV10',
          references: [{ uri: '', '@type': 'Other', label: 'Hardfork to PV10' }],
        },
        authors: [
          {
            name: 'Carlos',
            witness: {
              publicKey: '7ea09a34aebb13c9841c71397b1cabfec5ddf950405293dee496cac2f437480a',
              signature:
                'a476985b4cc0d457f247797611799a6f6a80fc8cb7ec9dcb5a8223888d0618e30de165f3d869c4a0d9107d8a5b612ad7c5e42441907f5b91796f0d7187d64a01',
              witnessAlgorithm: 'ed25519',
            },
          },
        ],
        '@context': {
          body: {
            '@id': 'CIP108:body',
            '@context': {
              title: 'CIP108:title',
              abstract: 'CIP108:abstract',
              rationale: 'CIP108:rationale',
              motivation: 'CIP108:motivation',
              references: {
                '@id': 'CIP108:references',
                '@context': {
                  uri: 'CIP100:reference-uri',
                  Other: 'CIP100:OtherReference',
                  label: 'CIP100:reference-label',
                  referenceHash: {
                    '@id': 'CIP108:referenceHash',
                    '@context': {
                      hashDigest: 'CIP108:hashDigest',
                      hashAlgorithm: 'CIP100:hashAlgorithm',
                    },
                  },
                  GovernanceMetadata: 'CIP100:GovernanceMetadataReference',
                },
                '@container': '@set',
              },
            },
          },
          CIP100: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0100/README.md#',
          CIP108: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0108/README.md#',
          authors: {
            '@id': 'CIP100:authors',
            '@context': {
              name: 'http://xmlns.com/foaf/0.1/name',
              witness: {
                '@id': 'CIP100:witness',
                '@context': {
                  publicKey: 'CIP100:publicKey',
                  signature: 'CIP100:signature',
                  witnessAlgorithm: 'CIP100:witnessAlgorithm',
                },
              },
            },
            '@container': '@set',
          },
          '@language': 'en-us',
          hashAlgorithm: 'CIP100:hashAlgorithm',
        },
        hashAlgorithm: 'blake2b-256',
      },
      bytes:
        '\\x7b0a20202240636f6e74657874223a207b0a2020202022406c616e6775616765223a2022656e2d7573222c0a2020202022434950313030223a202268747470733a2f2f6769746875622e636f6d2f63617264616e6f2d666f756e646174696f6e2f434950732f626c6f622f6d61737465722f4349502d303130302f524541444d452e6d6423222c0a2020202022434950313038223a202268747470733a2f2f6769746875622e636f6d2f63617264616e6f2d666f756e646174696f6e2f434950732f626c6f622f6d61737465722f4349502d303130382f524541444d452e6d6423222c0a202020202268617368416c676f726974686d223a20224349503130303a68617368416c676f726974686d222c0a2020202022626f6479223a207b0a20202020202022406964223a20224349503130383a626f6479222c0a2020202020202240636f6e74657874223a207b0a2020202020202020227265666572656e636573223a207b0a2020202020202020202022406964223a20224349503130383a7265666572656e636573222c0a202020202020202020202240636f6e7461696e6572223a202240736574222c0a202020202020202020202240636f6e74657874223a207b0a20202020202020202020202022476f7665726e616e63654d65746164617461223a20224349503130303a476f7665726e616e63654d657461646174615265666572656e6365222c0a202020202020202020202020224f74686572223a20224349503130303a4f746865725265666572656e6365222c0a202020202020202020202020226c6162656c223a20224349503130303a7265666572656e63652d6c6162656c222c0a20202020202020202020202022757269223a20224349503130303a7265666572656e63652d757269222c0a202020202020202020202020227265666572656e636548617368223a207b0a202020202020202020202020202022406964223a20224349503130383a7265666572656e636548617368222c0a20202020202020202020202020202240636f6e74657874223a207b0a202020202020202020202020202020202268617368446967657374223a20224349503130383a68617368446967657374222c0a202020202020202020202020202020202268617368416c676f726974686d223a20224349503130303a68617368416c676f726974686d220a20202020202020202020202020207d0a2020202020202020202020207d0a202020202020202020207d0a20202020202020207d2c0a2020202020202020227469746c65223a20224349503130383a7469746c65222c0a2020202020202020226162737472616374223a20224349503130383a6162737472616374222c0a2020202020202020226d6f7469766174696f6e223a20224349503130383a6d6f7469766174696f6e222c0a202020202020202022726174696f6e616c65223a20224349503130383a726174696f6e616c65220a2020202020207d0a202020207d2c0a2020202022617574686f7273223a207b0a20202020202022406964223a20224349503130303a617574686f7273222c0a2020202020202240636f6e7461696e6572223a202240736574222c0a2020202020202240636f6e74657874223a207b0a2020202020202020226e616d65223a2022687474703a2f2f786d6c6e732e636f6d2f666f61662f302e312f6e616d65222c0a2020202020202020227769746e657373223a207b0a2020202020202020202022406964223a20224349503130303a7769746e657373222c0a202020202020202020202240636f6e74657874223a207b0a202020202020202020202020227769746e657373416c676f726974686d223a20224349503130303a7769746e657373416c676f726974686d222c0a202020202020202020202020227075626c69634b6579223a20224349503130303a7075626c69634b6579222c0a202020202020202020202020227369676e6174757265223a20224349503130303a7369676e6174757265220a202020202020202020207d0a20202020202020207d0a2020202020207d0a202020207d0a20207d2c0a20202268617368416c676f726974686d223a2022626c616b6532622d323536222c0a202022626f6479223a207b0a20202020227469746c65223a202248617264666f726b20746f2050726f746f636f6c2076657273696f6e203130222c0a20202020226162737472616374223a20224c6574277320686176652073616e63686f4e657420696e2066756c6c20676f7665726e616e636520617320736f6f6e20617320706f737369626c65222c0a20202020226d6f7469766174696f6e223a2022505639206973206e6f742061732066756e2061732050563130222c0a2020202022726174696f6e616c65223a20224c65742773206b6565702074657374696e67207374756666222c0a20202020227265666572656e636573223a205b0a2020202020207b0a2020202020202020224074797065223a20224f74686572222c0a2020202020202020226c6162656c223a202248617264666f726b20746f2050563130222c0a202020202020202022757269223a2022220a2020202020207d0a202020205d0a20207d2c0a202022617574686f7273223a205b0a202020207b0a202020202020226e616d65223a20224361726c6f73222c0a202020202020227769746e657373223a207b0a2020202020202020227769746e657373416c676f726974686d223a202265643235353139222c0a2020202020202020227075626c69634b6579223a202237656130396133346165626231336339383431633731333937623163616266656335646466393530343035323933646565343936636163326634333734383061222c0a2020202020202020227369676e6174757265223a20226134373639383562346363306434353766323437373937363131373939613666366138306663386362376563396463623561383232333838386430363138653330646531363566336438363963346130643931303764386135623631326164376335653432343431393037663562393137393666306437313837643634613031220a2020202020207d0a202020207d0a20205d0a7d',
    },
  },
)

export const EpochContentSchema = t.Object({
  epoch: t.Integer({ maximum: 9007199254740991, example: 225, description: 'Epoch number' }),
  start_time: t.Integer({
    maximum: 9007199254740991,
    example: 1603403091,
    description: 'Unix time of the start of the epoch',
  }),
  end_time: t.Integer({
    maximum: 9007199254740991,
    example: 1603835086,
    description: 'Unix time of the end of the epoch',
  }),
  first_block_time: t.Integer({
    maximum: 9007199254740991,
    example: 1603403092,
    description: 'Unix time of the first block of the epoch',
  }),
  last_block_time: t.Integer({
    maximum: 9007199254740991,
    example: 1603835084,
    description: 'Unix time of the last block of the epoch',
  }),
  block_count: t.Integer({
    maximum: 9007199254740991,
    example: 21298,
    description: 'Number of blocks within the epoch',
  }),
  tx_count: t.Integer({
    maximum: 9007199254740991,
    example: 17856,
    description: 'Number of transactions within the epoch',
  }),
  output: t.String({
    example: '7849943934049314',
    description: 'Sum of all the transactions within the epoch in Lovelaces',
  }),
  fees: t.String({
    example: '4203312194',
    description: 'Sum of all the fees within the epoch in Lovelaces',
  }),
  active_stake: t.Union([
    t.String({
      example: '784953934049314',
      description: 'Sum of all the active stakes within the epoch in Lovelaces',
    }),
    t.Null(),
  ]),
})

export const EpochParamContentSchema = t.Object({
  epoch: t.Integer({ maximum: 9007199254740991, example: 225, description: 'Epoch number' }),
  min_fee_a: t.Integer({
    maximum: 9007199254740991,
    example: 44,
    description: 'The linear factor for the minimum fee calculation for given epoch',
  }),
  min_fee_b: t.Integer({
    maximum: 9007199254740991,
    example: 155381,
    description: 'The constant factor for the minimum fee calculation',
  }),
  max_block_size: t.Integer({
    maximum: 9007199254740991,
    example: 65536,
    description: 'Maximum block body size in Bytes',
  }),
  max_tx_size: t.Integer({
    maximum: 9007199254740991,
    example: 16384,
    description: 'Maximum transaction size',
  }),
  max_block_header_size: t.Integer({
    maximum: 9007199254740991,
    example: 1100,
    description: 'Maximum block header size',
  }),
  key_deposit: t.String({
    example: '2000000',
    description: 'The amount of a key registration deposit in Lovelaces',
  }),
  pool_deposit: t.String({
    example: '500000000',
    description: 'The amount of a pool registration deposit in Lovelaces',
  }),
  e_max: t.Integer({
    maximum: 9007199254740991,
    example: 18,
    description: 'Epoch bound on pool retirement',
  }),
  n_opt: t.Integer({
    maximum: 9007199254740991,
    example: 150,
    description: 'Desired number of pools',
  }),
  a0: t.Number({ example: 0.3, description: 'Pool pledge influence' }),
  rho: t.Number({ example: 0.003, description: 'Monetary expansion' }),
  tau: t.Number({ example: 0.2, description: 'Treasury expansion' }),
  decentralisation_param: t.Number({
    example: 0.5,
    description: 'Percentage of blocks produced by federated nodes',
  }),
  extra_entropy: t.Union([
    t.String({ example: null, description: 'Seed for extra entropy' }),
    t.Null(),
  ]),
  protocol_major_ver: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description: 'Accepted protocol major version',
  }),
  protocol_minor_ver: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Accepted protocol minor version',
  }),
  min_utxo: t.String({
    example: '1000000',
    description: 'Minimum UTXO value. Use `coins_per_utxo_size` for Alonzo and later eras',
    deprecated: true,
  }),
  min_pool_cost: t.String({
    example: '340000000',
    description: 'Minimum stake cost forced on the pool',
  }),
  nonce: t.String({
    example: '1a3be38bcbb7911969283716ad7aa550250226b76a61fc51cc9a9a35d9276d81',
    description: 'Epoch number only used once',
  }),
  cost_models: t.Union([
    t.Object(
      {},
      {
        example: {
          PlutusV1: {
            'addInteger-cpu-arguments-intercept': 197209,
            'addInteger-cpu-arguments-slope': 0,
          },
          PlutusV2: {
            'addInteger-cpu-arguments-intercept': 197209,
            'addInteger-cpu-arguments-slope': 0,
          },
        },
        description:
          'Cost models parameters for Plutus Core scripts. Deprecated, use `cost_models_raw` instead.',
        deprecated: true,
      },
    ),
    t.Null(),
  ]),
  cost_models_raw: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            PlutusV1: [
              100788,
              420,
              1,
              1,
              1000,
              173,
              0,
              1,
              1000,
              59957,
              4,
              1,
              11183,
              32,
              201305,
              8356,
              '...',
            ],
            PlutusV2: [
              100788,
              420,
              1,
              1,
              1000,
              173,
              0,
              1,
              1000,
              59957,
              4,
              1,
              11183,
              32,
              201305,
              8356,
              '...',
            ],
            PlutusV3: [
              100788,
              420,
              1,
              1,
              1000,
              173,
              0,
              1,
              1000,
              59957,
              4,
              1,
              11183,
              32,
              201305,
              8356,
              '...',
            ],
          },
          description: 'Cost models parameters for Plutus Core scripts in raw list form',
        },
      ),
      t.Null(),
    ]),
  ),
  price_mem: t.Union([
    t.Number({ example: 0.0577, description: 'The per word cost of script memory usage' }),
    t.Null(),
  ]),
  price_step: t.Union([
    t.Number({ example: 0.0000721, description: 'The cost of script execution step usage' }),
    t.Null(),
  ]),
  max_tx_ex_mem: t.Union([
    t.String({
      example: '10000000',
      description:
        'The maximum number of execution memory allowed to be used in a single transaction',
    }),
    t.Null(),
  ]),
  max_tx_ex_steps: t.Union([
    t.String({
      example: '10000000000',
      description:
        'The maximum number of execution steps allowed to be used in a single transaction',
    }),
    t.Null(),
  ]),
  max_block_ex_mem: t.Union([
    t.String({
      example: '50000000',
      description: 'The maximum number of execution memory allowed to be used in a single block',
    }),
    t.Null(),
  ]),
  max_block_ex_steps: t.Union([
    t.String({
      example: '40000000000',
      description: 'The maximum number of execution steps allowed to be used in a single block',
    }),
    t.Null(),
  ]),
  max_val_size: t.Union([
    t.String({ example: '5000', description: 'The maximum Val size' }),
    t.Null(),
  ]),
  collateral_percent: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description:
        'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
    }),
    t.Null(),
  ]),
  max_collateral_inputs: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'The maximum number of collateral inputs allowed in a transaction',
    }),
    t.Null(),
  ]),
  coins_per_utxo_size: t.Union([
    t.String({
      example: '34482',
      description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
    }),
    t.Null(),
  ]),
  coins_per_utxo_word: t.Union([
    t.String({
      example: '34482',
      description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
      deprecated: true,
    }),
    t.Null(),
  ]),
  pvt_motion_no_confidence: t.Union([
    t.Number({ description: 'Pool Voting threshold for motion of no-confidence.' }),
    t.Null(),
  ]),
  pvt_committee_normal: t.Union([
    t.Number({ description: 'Pool Voting threshold for new committee/threshold (normal state).' }),
    t.Null(),
  ]),
  pvt_committee_no_confidence: t.Union([
    t.Number({
      description: 'Pool Voting threshold for new committee/threshold (state of no-confidence).',
    }),
    t.Null(),
  ]),
  pvt_hard_fork_initiation: t.Union([
    t.Number({ description: 'Pool Voting threshold for hard-fork initiation.' }),
    t.Null(),
  ]),
  dvt_motion_no_confidence: t.Union([
    t.Number({ description: 'DRep Vote threshold for motion of no-confidence.' }),
    t.Null(),
  ]),
  dvt_committee_normal: t.Union([
    t.Number({ description: 'DRep Vote threshold for new committee/threshold (normal state).' }),
    t.Null(),
  ]),
  dvt_committee_no_confidence: t.Union([
    t.Number({
      description: 'DRep Vote threshold for new committee/threshold (state of no-confidence).',
    }),
    t.Null(),
  ]),
  dvt_update_to_constitution: t.Union([
    t.Number({ description: 'DRep Vote threshold for update to the Constitution.' }),
    t.Null(),
  ]),
  dvt_hard_fork_initiation: t.Union([
    t.Number({ description: 'DRep Vote threshold for hard-fork initiation.' }),
    t.Null(),
  ]),
  dvt_p_p_network_group: t.Union([
    t.Number({ description: 'DRep Vote threshold for protocol parameter changes, network group.' }),
    t.Null(),
  ]),
  dvt_p_p_economic_group: t.Union([
    t.Number({
      description: 'DRep Vote threshold for protocol parameter changes, economic group.',
    }),
    t.Null(),
  ]),
  dvt_p_p_technical_group: t.Union([
    t.Number({
      description: 'DRep Vote threshold for protocol parameter changes, technical group.',
    }),
    t.Null(),
  ]),
  dvt_p_p_gov_group: t.Union([
    t.Number({
      description: 'DRep Vote threshold for protocol parameter changes, governance group.',
    }),
    t.Null(),
  ]),
  dvt_treasury_withdrawal: t.Union([
    t.Number({ description: 'DRep Vote threshold for treasury withdrawal.' }),
    t.Null(),
  ]),
  committee_min_size: t.Union([
    t.String({ description: 'Minimal constitutional committee size.' }),
    t.Null(),
  ]),
  committee_max_term_length: t.Union([
    t.String({ description: 'Constitutional committee term limits.' }),
    t.Null(),
  ]),
  gov_action_lifetime: t.Union([
    t.String({ description: 'Governance action expiration.' }),
    t.Null(),
  ]),
  gov_action_deposit: t.Union([t.String({ description: 'Governance action deposit.' }), t.Null()]),
  drep_deposit: t.Union([t.String({ description: 'DRep deposit amount.' }), t.Null()]),
  drep_activity: t.Union([t.String({ description: 'DRep activity period.' }), t.Null()]),
  pvtpp_security_group: t.Union([
    t.Number({
      description:
        'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
      deprecated: true,
    }),
    t.Null(),
  ]),
  pvt_p_p_security_group: t.Union([
    t.Number({
      description: 'Pool Voting threshold for security-relevant protocol parameters changes.',
    }),
    t.Null(),
  ]),
  min_fee_ref_script_cost_per_byte: t.Union([t.Number(), t.Null()]),
})

export const EpochContentArraySchema = t.Array(EpochContentSchema)

export const EpochStakeContentSchema = t.Array(
  t.Object({
    stake_address: t.String({
      example: 'stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk',
      description: 'Stake address',
    }),
    pool_id: t.String({
      example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      description: 'Bech32 prefix of the pool delegated to',
    }),
    amount: t.String({
      example: '4440295078',
      description: 'Amount of active delegated stake in Lovelaces',
    }),
  }),
)

export const EpochStakePoolContentSchema = t.Array(
  t.Object({
    stake_address: t.String({
      example: 'stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk',
      description: 'Stake address',
    }),
    amount: t.String({
      example: '4440295078',
      description: 'Amount of active delegated stake in Lovelaces',
    }),
  }),
)

export const EpochBlockContentSchema = t.Array(t.String({ description: 'Hash of the block' }), {
  example: [
    'd0fa315687e99ccdc96b14cc2ea74a767405d64427b648c470731a9b69e4606e',
    '38bc6efb92a830a0ed22a64f979d120d26483fd3c811f6622a8c62175f530878',
    'f3258fcd8b975c061b4fcdcfcbb438807134d6961ec278c200151274893b6b7d',
  ],
})

export const TxContentSchema = t.Object({
  hash: t.String({
    example: '1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477',
    description: 'Transaction hash',
  }),
  block: t.String({
    example: '356b7d7dbb696ccd12775c016941057a9dc70898d87a63fc752271bb46856940',
    description: 'Block hash',
  }),
  block_height: t.Integer({
    maximum: 9007199254740991,
    example: 123456,
    description: 'Block number',
  }),
  block_time: t.Integer({
    maximum: 9007199254740991,
    example: 1635505891,
    description: 'Block creation time in UNIX time',
  }),
  slot: t.Integer({ maximum: 9007199254740991, example: 42000000, description: 'Slot number' }),
  index: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Transaction index within the block',
  }),
  output_amount: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      { description: 'The sum of all the UTXO per asset' },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  fees: t.String({ example: '182485', description: 'Fees of the transaction in Lovelaces' }),
  deposit: t.String({ example: '0', description: 'Deposit within the transaction in Lovelaces' }),
  size: t.Integer({
    maximum: 9007199254740991,
    example: 433,
    description: 'Size of the transaction in Bytes',
  }),
  invalid_before: t.Union([
    t.String({
      example: null,
      description: 'Left (included) endpoint of the timelock validity intervals',
    }),
    t.Null(),
  ]),
  invalid_hereafter: t.Union([
    t.String({
      example: '13885913',
      description: 'Right (excluded) endpoint of the timelock validity intervals',
    }),
    t.Null(),
  ]),
  utxo_count: t.Integer({
    maximum: 9007199254740991,
    example: 4,
    description: 'Count of UTXOs within the transaction',
  }),
  withdrawal_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of the withdrawals within the transaction',
  }),
  mir_cert_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of the MIR certificates within the transaction',
  }),
  delegation_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of the delegations within the transaction',
  }),
  stake_cert_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of the stake keys (de)registration within the transaction',
  }),
  pool_update_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'Count of the stake pool registration and update certificates within the transaction',
  }),
  pool_retire_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of the stake pool retirement certificates within the transaction',
  }),
  asset_mint_or_burn_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of asset mints and burns within the transaction',
  }),
  redeemer_count: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Count of redeemers within the transaction',
  }),
  valid_contract: t.Boolean({
    example: true,
    description: 'True if contract script passed validation',
  }),
  treasury_donation: t.String({ example: '0', description: 'Treasury donation in Lovelaces' }),
})

export const TxContentUtxoSchema = t.Object({
  hash: t.String({
    example: '1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477',
    description: 'Transaction hash',
  }),
  inputs: t.Array(
    t.Object({
      address: t.String({
        example:
          'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
        description: 'Input address',
      }),
      amount: t.Array(
        t.Object(
          {
            unit: t.String({ description: 'The unit of the value' }),
            quantity: t.String({ description: 'The quantity of the unit' }),
          },
          { description: 'The sum of all the UTXO per asset' },
        ),
        {
          example: [
            { unit: 'lovelace', quantity: '42000000' },
            {
              unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
              quantity: '12',
            },
          ],
        },
      ),
      tx_hash: t.String({
        example: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0',
        description: 'Hash of the UTXO transaction',
      }),
      output_index: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'UTXO index in the transaction',
      }),
      data_hash: t.Union([
        t.String({
          example: '9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710',
          description: 'The hash of the transaction output datum',
        }),
        t.Null(),
      ]),
      inline_datum: t.Union([
        t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
        t.Null(),
      ]),
      reference_script_hash: t.Union([
        t.String({
          example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
          description: 'The hash of the reference script of the input',
        }),
        t.Null(),
      ]),
      collateral: t.Boolean({
        example: false,
        description: 'Whether the input is a collateral consumed on script validation failure',
      }),
      reference: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the input is a reference transaction input',
        }),
      ),
    }),
  ),
  outputs: t.Array(
    t.Object({
      address: t.String({
        example:
          'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
        description: 'Output address',
      }),
      amount: t.Array(
        t.Object(
          {
            unit: t.String({ description: 'The unit of the value' }),
            quantity: t.String({ description: 'The quantity of the unit' }),
          },
          { description: 'The sum of all the UTXO per asset' },
        ),
        {
          example: [
            { unit: 'lovelace', quantity: '42000000' },
            {
              unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
              quantity: '12',
            },
          ],
        },
      ),
      output_index: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'UTXO index in the transaction',
      }),
      data_hash: t.Union([
        t.String({
          example: '9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710',
          description: 'The hash of the transaction output datum',
        }),
        t.Null(),
      ]),
      inline_datum: t.Union([
        t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
        t.Null(),
      ]),
      collateral: t.Boolean({
        example: false,
        description: 'Whether the output is a collateral output',
      }),
      reference_script_hash: t.Union([
        t.String({
          example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
          description: 'The hash of the reference script of the output',
        }),
        t.Null(),
      ]),
      consumed_by_tx: t.Optional(
        t.Union([
          t.String({
            example: '66c29b56952f6085afac3b0632d781af78d020b080063bcfd6c54b8e2b8fed41',
            description:
              'Transaction hash that consumed the UTXO or null for unconsumed UTXOs. Always null for collateral outputs.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const TxContentStakeAddrSchema = t.Array(
  t.Object({
    cert_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
    }),
    address: t.String({
      example: 'stake1u9t3a0tcwune5xrnfjg4q7cpvjlgx9lcv0cuqf5mhfjwrvcwrulda',
      description: 'Delegation stake address',
    }),
    registration: t.Boolean({
      example: true,
      description: 'Registration boolean, false if deregistration',
    }),
  }),
)

export const TxContentDelegationsSchema = t.Array(
  t.Object({
    index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
      deprecated: true,
    }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
    }),
    address: t.String({
      example: 'stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc',
      description: 'Bech32 delegation stake address',
    }),
    pool_id: t.String({
      example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      description: 'Bech32 ID of delegated stake pool',
    }),
    active_epoch: t.Integer({
      maximum: 9007199254740991,
      example: 210,
      description: 'Epoch in which the delegation becomes active',
    }),
  }),
)

export const TxContentWithdrawalsSchema = t.Array(
  t.Object({
    address: t.String({
      example: 'stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc',
      description: 'Bech32 withdrawal address',
    }),
    amount: t.String({ example: '431833601', description: 'Withdrawal amount in Lovelaces' }),
  }),
)

export const TxContentMirsSchema = t.Array(
  t.Object({
    pot: t.UnionEnum(['reserve', 'treasury'], {
      example: 'reserve',
      description: 'Source of MIR funds',
      default: undefined,
    }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
    }),
    address: t.String({
      example: 'stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc',
      description: 'Bech32 stake address',
    }),
    amount: t.String({ example: '431833601', description: 'MIR amount in Lovelaces' }),
  }),
)

export const TxContentPoolCertsSchema = t.Array(
  t.Object({
    cert_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
    }),
    pool_id: t.String({
      example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      description: 'Bech32 encoded pool ID',
    }),
    vrf_key: t.String({
      example: '0b5245f9934ec2151116fb8ec00f35fd00e0aa3b075c4ed12cce440f999d8233',
      description: 'VRF key hash',
    }),
    pledge: t.String({
      example: '5000000000',
      description: 'Stake pool certificate pledge in Lovelaces',
    }),
    margin_cost: t.Number({ example: 0.05, description: 'Margin tax cost of the stake pool' }),
    fixed_cost: t.String({
      example: '340000000',
      description: 'Fixed tax cost of the stake pool in Lovelaces',
    }),
    reward_account: t.String({
      example: 'stake1uxkptsa4lkr55jleztw43t37vgdn88l6ghclfwuxld2eykgpgvg3f',
      description: 'Bech32 reward account of the stake pool',
    }),
    owners: t.Array(t.String({ description: 'Bech32 accounts of the pool owners' }), {
      example: ['stake1u98nnlkvkk23vtvf9273uq7cph5ww6u2yq2389psuqet90sv4xv9v'],
    }),
    metadata: t.Union([
      t.Object({
        url: t.Union([
          t.String({
            example: 'https://stakenuts.com/mainnet.json',
            description: 'URL to the stake pool metadata',
          }),
          t.Null(),
        ]),
        hash: t.Union([
          t.String({
            example: '47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c',
            description: 'Hash of the metadata file',
          }),
          t.Null(),
        ]),
        ticker: t.Union([
          t.String({ example: 'NUTS', description: 'Ticker of the stake pool' }),
          t.Null(),
        ]),
        name: t.Union([
          t.String({ example: 'Stake Nuts', description: 'Name of the stake pool' }),
          t.Null(),
        ]),
        description: t.Union([
          t.String({ example: 'The best pool ever', description: 'Description of the stake pool' }),
          t.Null(),
        ]),
        homepage: t.Union([
          t.String({
            example: 'https://stakentus.com/',
            description: 'Home page of the stake pool',
          }),
          t.Null(),
        ]),
      }),
      t.Null(),
    ]),
    relays: t.Array(
      t.Object({
        ipv4: t.Union([
          t.String({ example: '4.4.4.4', description: 'IPv4 address of the relay' }),
          t.Null(),
        ]),
        ipv6: t.Union([
          t.String({
            example: 'https://stakenuts.com/mainnet.json',
            description: 'IPv6 address of the relay',
          }),
          t.Null(),
        ]),
        dns: t.Union([
          t.String({ example: 'relay1.stakenuts.com', description: 'DNS name of the relay' }),
          t.Null(),
        ]),
        dns_srv: t.Union([
          t.String({
            example: '_relays._tcp.relays.stakenuts.com',
            description: 'DNS SRV entry of the relay',
          }),
          t.Null(),
        ]),
        port: t.Integer({
          maximum: 9007199254740991,
          example: 3001,
          description: 'Network port of the relay',
        }),
      }),
    ),
    active_epoch: t.Integer({
      maximum: 9007199254740991,
      example: 210,
      description: 'Epoch in which the update becomes active',
    }),
  }),
)

export const TxContentPoolRetiresSchema = t.Array(
  t.Object({
    cert_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the certificate within the transaction',
    }),
    pool_id: t.String({
      example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      description: 'Bech32 stake pool ID',
    }),
    retiring_epoch: t.Integer({
      maximum: 9007199254740991,
      example: 216,
      description: 'Epoch in which the pool becomes retired',
    }),
  }),
)

export const TxContentMetadataSchema = t.Array(
  t.Object({
    label: t.String({ description: 'Metadata label' }),
    json_metadata: t.Union([t.String(), t.Object({})], { description: 'Content of the metadata' }),
  }),
  {
    example: [
      {
        label: '1967',
        json_metadata: {
          metadata: 'https://nut.link/metadata.json',
          hash: '6bf124f217d0e5a0a8adb1dbd8540e1334280d49ab861127868339f43b3948af',
        },
      },
      {
        label: '1968',
        json_metadata: { ADAUSD: [{ value: '0.10409800535729975', source: 'ergoOracles' }] },
      },
    ],
  },
)

export const TxContentMetadataCborSchema = t.Array(
  t.Object({
    label: t.String({ description: 'Metadata label' }),
    cbor_metadata: t.Union([
      t.String({ description: 'Content of the CBOR metadata', deprecated: true }),
      t.Null(),
    ]),
    metadata: t.Union([t.String({ description: 'Content of the CBOR metadata in hex' }), t.Null()]),
  }),
  {
    example: [
      {
        label: '1968',
        cbor_metadata: '\\xa100a16b436f6d62696e6174696f6e8601010101010c',
        metadata: 'a100a16b436f6d62696e6174696f6e8601010101010c',
      },
    ],
  },
)

export const TxContentRedeemersSchema = t.Array(
  t.Object({
    tx_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the redeemer within the transaction',
    }),
    purpose: t.UnionEnum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'], {
      example: 'spend',
      description: 'Validation purpose',
      default: undefined,
    }),
    script_hash: t.String({
      example: 'ec26b89af41bef0f7585353831cb5da42b5b37185e0c8a526143b824',
      description: 'Script hash',
    }),
    redeemer_data_hash: t.String({
      example: '923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec',
      description: 'Redeemer data hash',
    }),
    datum_hash: t.String({
      example: '923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec',
      description: 'Datum hash',
      deprecated: true,
    }),
    unit_mem: t.String({ example: '1700', description: 'The budget in Memory to run a script' }),
    unit_steps: t.String({
      example: '476468',
      description: 'The budget in CPU steps to run a script',
    }),
    fee: t.String({ example: '172033', description: 'The fee consumed to run the script' }),
  }),
)

export const TxContentRequiredSignersSchema = t.Array(
  t.Object({
    witness_hash: t.String({
      example: 'd52e11f3e48436dd42dbec6d88c239732e503b8b7a32af58e5f87625',
      description: 'Hash of the witness',
    }),
  }),
)

export const TxContentCborSchema = t.Object(
  { cbor: t.String({ description: 'CBOR serialized transaction' }) },
  {
    example: {
      cbor: '84a40081825820203e5b61e0949ffc8fe594727cf7ed73c7396cc2bd212af9a680c9423b5880eb00018282583900f0c60254ecb0addd4c7e40c28fd05b65014ab4c8ecece06c7dcee5a0724bf93336a8225e7ef152b41aea955173be91af19250edea1ddafab1a000f42408258390014beadb876d0a2a593fe2f1b539389e00731290910170e9a1be78e847d2ccdc7af469706878018739bcfde9ae23f009c4ae38aee0a4b4f3a1b0000000253fa0f93021a0002922d031a0303c827a100818258207d3ae39f9a1c916ac7c13f10c7d67c70b870c286a1af71485455c5022a3f391d5840e2f481acd1601a3f39fa976317bba685ddd774621a92611edaaa3df9f48a3b13d8b25ecb2f28b031c1602512418efed3033e463a0dcd22a856c808033cc9e00ff5f6',
    },
  },
)

export const AccountContentSchema = t.Object({
  stake_address: t.String({
    example: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
    description: 'Bech32 stake address',
  }),
  active: t.Boolean({
    example: true,
    description:
      'Delegation state of the account. **Note:** For registration state, use the `registered` field instead.',
  }),
  registered: t.Boolean({ example: true, description: 'Registration state of an account' }),
  active_epoch: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 412,
      description: 'Epoch of the most recent action - registration or deregistration',
    }),
    t.Null(),
  ]),
  controlled_amount: t.String({
    example: '619154618165',
    description: 'Balance of the account in Lovelaces',
  }),
  rewards_sum: t.String({
    example: '319154618165',
    description: 'Sum of all rewards for the account in the Lovelaces',
  }),
  withdrawals_sum: t.String({
    example: '12125369253',
    description: 'Sum of all the withdrawals for the account in Lovelaces',
  }),
  reserves_sum: t.String({
    example: '319154618165',
    description: 'Sum of all  funds from reserves for the account in the Lovelaces',
  }),
  treasury_sum: t.String({
    example: '12000000',
    description: 'Sum of all funds from treasury for the account in the Lovelaces',
  }),
  withdrawable_amount: t.String({
    example: '319154618165',
    description:
      "Sum of available rewards that haven't been withdrawn yet for the account in the Lovelaces",
  }),
  pool_id: t.Union([
    t.String({
      example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      description: 'Bech32 pool ID to which this account is delegated',
    }),
    t.Null(),
  ]),
  drep_id: t.Union([
    t.String({
      example: 'drep15cfxz9exyn5rx0807zvxfrvslrjqfchrd4d47kv9e0f46uedqtc',
      description: 'Bech32 drep ID to which this account is delegated',
    }),
    t.Null(),
  ]),
})

export const AccountRewardContentSchema = t.Array(
  t.Object({
    epoch: t.Integer({ maximum: 9007199254740991, description: 'Epoch of the associated reward' }),
    amount: t.String({ description: 'Rewards for given epoch in Lovelaces' }),
    pool_id: t.String({ description: 'Bech32 pool ID being delegated to' }),
    type: t.UnionEnum(['leader', 'member', 'pool_deposit_refund'], {
      description: 'Type of the reward',
      default: undefined,
    }),
  }),
  {
    example: [
      {
        epoch: 215,
        amount: '12695385',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        type: 'member',
      },
      {
        epoch: 216,
        amount: '3586329',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        type: 'member',
      },
      {
        epoch: 217,
        amount: '1',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        type: 'member',
      },
      {
        epoch: 217,
        amount: '1337',
        pool_id: 'pool1cytwr0n7eas6du2h2xshl8ypa1yqr18f0erlhhjcuczysiunjcs',
        type: 'leader',
      },
      {
        epoch: 218,
        amount: '1395265',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        type: 'member',
      },
      {
        epoch: 218,
        amount: '500000000',
        pool_id: 'pool1cytwr0n7eas6du2h2xshl8ypa1yqr18f0erlhhjcuczysiunjcs',
        type: 'pool_deposit_refund',
      },
    ],
  },
)

export const AccountHistoryContentSchema = t.Array(
  t.Object({
    active_epoch: t.Integer({
      maximum: 9007199254740991,
      example: 210,
      description: 'Epoch in which the stake was active',
    }),
    amount: t.String({ description: 'Stake amount in Lovelaces' }),
    pool_id: t.String({ description: 'Bech32 ID of pool being delegated to' }),
  }),
  {
    example: [
      {
        active_epoch: 210,
        amount: '12695385',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      },
      {
        active_epoch: 211,
        amount: '22695385',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
      },
    ],
  },
)

export const AccountDelegationContentSchema = t.Array(
  t.Object({
    active_epoch: t.Integer({
      maximum: 9007199254740991,
      example: 210,
      description: 'Epoch in which the delegation becomes active',
    }),
    tx_hash: t.String({ description: 'Hash of the transaction containing the delegation' }),
    amount: t.String({ description: 'Rewards for given epoch in Lovelaces' }),
    pool_id: t.String({ description: 'Bech32 ID of pool being delegated to' }),
    tx_slot: t.Integer({
      maximum: 9007199254740991,
      description: 'Slot of the transaction containing the delegation',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time of the transaction containing the delegation',
    }),
    block_height: t.Integer({
      maximum: 9007199254740991,
      description: 'Block height of the transaction containing the delegation',
    }),
  }),
  {
    example: [
      {
        active_epoch: 210,
        tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        amount: '12695385',
        pool_id: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        tx_slot: 45093580,
        block_time: 1646437200,
        block_height: 6745358,
      },
      {
        active_epoch: 242,
        tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dde628516157f0',
        amount: '12691385',
        pool_id: 'pool1kchver88u3kygsak8wgll7htr8uxn5v35lfrsyy842nkscrzyvj',
        tx_slot: 48093580,
        block_time: 1649033600,
        block_height: 7126896,
      },
    ],
  },
)

export const AccountRegistrationContentSchema = t.Array(
  t.Object({
    tx_hash: t.String({
      description: 'Hash of the transaction containing the (de)registration certificate',
    }),
    action: t.UnionEnum(['registered', 'deregistered'], {
      description: 'Action in the certificate',
      default: undefined,
    }),
    deposit: t.Union([
      t.String({
        description:
          'Deposit in Lovelaces paid at this registration. `null` on `deregistered` rows.',
      }),
      t.Null(),
    ]),
    tx_slot: t.Integer({
      maximum: 9007199254740991,
      description: 'Slot of the transaction containing the (de)registration certificate',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description:
        'Block creation time in UNIX time of the transaction containing the (de)registration certificate',
    }),
    block_height: t.Integer({
      maximum: 9007199254740991,
      description: 'Block height of the transaction containing the (de)registration certificate',
    }),
  }),
  {
    example: [
      {
        tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        action: 'registered',
        deposit: '2000000',
        tx_slot: 45093580,
        block_time: 1646437200,
        block_height: 6745358,
      },
      {
        tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dde628516157f0',
        action: 'deregistered',
        deposit: null,
        tx_slot: 48093580,
        block_time: 1649033600,
        block_height: 7126896,
      },
    ],
  },
)

export const AccountWithdrawalContentSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction containing the withdrawal' }),
    amount: t.String({ description: 'Withdrawal amount in Lovelaces' }),
    tx_slot: t.Integer({
      maximum: 9007199254740991,
      description: 'Slot of the transaction containing the withdrawal',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time of the transaction containing the withdrawal',
    }),
    block_height: t.Integer({
      maximum: 9007199254740991,
      description: 'Block height of the transaction containing the withdrawal',
    }),
  }),
  {
    example: [
      {
        tx_hash: '48a9625c841eea0dd2bb6cf551eabe6523b7290c9ce34be74eedef2dd8f7ecc5',
        amount: '454541212442',
        tx_slot: 45093580,
        block_time: 1646437200,
        block_height: 6745358,
      },
      {
        tx_hash: '4230b0cbccf6f449f0847d8ad1d634a7a49df60d8c142bb8cc2dbc8ca03d9e34',
        amount: '97846969',
        tx_slot: 48093580,
        block_time: 1649033600,
        block_height: 7126896,
      },
    ],
  },
)

export const AccountMirContentSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction containing the MIR' }),
    amount: t.String({ description: 'MIR amount in Lovelaces' }),
    tx_slot: t.Integer({
      maximum: 9007199254740991,
      description: 'Slot of the transaction containing the MIR',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time of the transaction containing the MIR',
    }),
    block_height: t.Integer({
      maximum: 9007199254740991,
      description: 'Block height of the transaction containing the MIR',
    }),
  }),
  {
    example: [
      {
        tx_hash: '69705bba1d687a816ff5a04ec0c358a1f1ef075ab7f9c6cc2763e792581cec6d',
        amount: '2193707473',
        tx_slot: 45093580,
        block_time: 1646437200,
        block_height: 6745358,
      },
      {
        tx_hash: 'baaa77b63d4d7d2bb3ab02c9b85978c2092c336dede7f59e31ad65452d510c13',
        amount: '14520198574',
        tx_slot: 48093580,
        block_time: 1649033600,
        block_height: 7126896,
      },
    ],
  },
)

export const AccountAddressesContentSchema = t.Array(
  t.Object({ address: t.String({ description: 'Address associated with the stake key' }) }),
  {
    example: [
      {
        address:
          'addr1qx2kd28nq8ac5prwg32hhvudlwggpgfp8utlyqxu6wqgz62f79qsdmm5dsknt9ecr5w468r9ey0fxwkdrwh08ly3tu9sy0f4qd',
      },
      {
        address:
          'addr1qys3czp8s9thc6u2fqed9yq3h24nyw28uk0m6mkgn9dkckjf79qsdmm5dsknt9ecr5w468r9ey0fxwkdrwh08ly3tu9suth4w4',
      },
      {
        address:
          'addr1q8j55h253zcvl326sk5qdt2n8z7eghzspe0ekxgncr796s2f79qsdmm5dsknt9ecr5w468r9ey0fxwkdrwh08ly3tu9sjmd35m',
      },
      {
        address:
          'addr1q8f7gxrprank3drhx8k5grlux7ene0nlwun8y9thu8mc3yjf79qsdmm5dsknt9ecr5w468r9ey0fxwkdrwh08ly3tu9sls6vnt',
      },
    ],
  },
)

export const AccountAddressesAssetsSchema = t.Array(
  t.Object(
    {
      unit: t.String({ description: 'The unit of the value' }),
      quantity: t.String({ description: 'The quantity of the unit' }),
    },
    { description: 'The sum of all assets of all addresses associated with a given account' },
  ),
  {
    example: [
      {
        unit: 'd5e6bf0500378d4f0da4e8dde6becec7621cd8cbf5cbb9b87013d4cc537061636542756433343132',
        quantity: '1',
      },
      {
        unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
        quantity: '125',
      },
    ],
  },
)

export const AccountAddressesTotalSchema = t.Object({
  stake_address: t.String({
    example: 'stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk',
    description: 'Bech32 encoded stake address',
  }),
  received_sum: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      {
        description:
          'The sum of all the UTXO per asset for all addresses associated with the account',
      },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  sent_sum: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      {
        description:
          'The sum of all the UTXO per asset for all addresses associated with the account',
      },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  tx_count: t.Integer({
    maximum: 9007199254740991,
    example: 12,
    description: 'Count of all transactions for all addresses associated with the account',
  }),
})

export const AccountUtxoContentSchema = t.Array(
  t.Object({
    address: t.String({
      example:
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      description: 'Bech32 encoded addresses',
    }),
    tx_hash: t.String({ description: 'Transaction hash of the UTXO' }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
      deprecated: true,
    }),
    output_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
    }),
    amount: t.Array(
      t.Object(
        {
          unit: t.String({ description: 'The unit of the value' }),
          quantity: t.String({ description: 'The quantity of the unit' }),
        },
        { description: 'The sum of all the UTXO per asset' },
      ),
    ),
    block: t.String({ description: 'Block hash of the UTXO' }),
    data_hash: t.Union([
      t.String({ description: 'The hash of the transaction output datum' }),
      t.Null(),
    ]),
    inline_datum: t.Union([
      t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
      t.Null(),
    ]),
    reference_script_hash: t.Union([
      t.String({
        example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
        description: 'The hash of the reference script of the output',
      }),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '39a7a284c2a0948189dc45dec670211cd4d72f7b66c5726c08d9b3df11e44d58',
        output_index: 0,
        amount: [{ unit: 'lovelace', quantity: '42000000' }],
        block: '7eb8e27d18686c7db9a18f8bbcfe34e3fed6e047afaa2d969904d15e934847e6',
        data_hash: '9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710',
        inline_datum: null,
        reference_script_hash: null,
      },
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '4c4e67bafa15e742c13c592b65c8f74c769cd7d9af04c848099672d1ba391b49',
        output_index: 0,
        amount: [{ unit: 'lovelace', quantity: '729235000' }],
        block: '953f1b80eb7c11a7ffcd67cbd4fde66e824a451aca5a4065725e5174b81685b7',
        data_hash: null,
        inline_datum: null,
        reference_script_hash: null,
      },
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '768c63e27a1c816a83dc7b07e78af673b2400de8849ea7e7b734ae1333d100d2',
        output_index: 1,
        amount: [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
        block: '5c571f83fe6c784d3fbc223792627ccf0eea96773100f9aedecf8b1eda4544d7',
        data_hash: null,
        inline_datum: null,
        reference_script_hash: null,
      },
    ],
  },
)

export const AccountTransactionsContentSchema = t.Array(
  t.Object({
    address: t.String({ description: 'Bech32 address' }),
    tx_hash: t.String({ description: 'Hash of the transaction' }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Transaction index within the block',
    }),
    block_height: t.Integer({ maximum: 9007199254740991, description: 'Block height' }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time',
    }),
  }),
  {
    example: [
      {
        address:
          'addr1q8zsjx7vxkl4esfejafhxthyew8c54c9ch95gkv3nz37sxrc9ty742qncmffaesxqarvqjmxmy36d9aht2duhmhvekgq3jd3w2',
        tx_hash: 'bd78e0e73fb1691f08746a331bd764d11552c3a36ef766d4f1a3bbdc7f29918d',
        tx_index: 34,
        block_height: 7900364,
        block_time: 1666114079,
      },
      {
        address:
          'addr1q8zsjx7vxkl4esfejafhxthyew8c54c9ch95gkv3nz37sxrc9ty742qncmffaesxqarvqjmxmy36d9aht2duhmhvekgq3jd3w2',
        tx_hash: '67e9a201bc08a92bcc6f447a4ed032300d933545ccd7f1da94ec1e8dbeb4a696',
        tx_index: 6,
        block_height: 7900557,
        block_time: 1666118180,
      },
      {
        address:
          'addr1qxrrzqsqnzqx3p8sxxsry936h6c78ml4rdl224f33l7pmcnc9ty742qncmffaesxqarvqjmxmy36d9aht2duhmhvekgqr735lq',
        tx_hash: '67e9a201bc08a92bcc6f447a4ed032300d933545ccd7f1da94ec1e8dbeb4a696',
        tx_index: 6,
        block_height: 7900557,
        block_time: 1666118180,
      },
    ],
  },
)

export const MempoolContentSchema = t.Array(
  t.Object({ tx_hash: t.String({ description: 'Hash of the transaction' }) }),
  { example: [{ tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0' }] },
)

export const MempoolTxContentSchema = t.Object({
  tx: t.Object({
    hash: t.String({
      example: '1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477',
      description: 'Transaction hash',
    }),
    output_amount: t.Array(
      t.Object(
        {
          unit: t.String({ description: 'The unit of the value' }),
          quantity: t.String({ description: 'The quantity of the unit' }),
        },
        { description: 'The sum of all the UTXO per asset' },
      ),
      {
        example: [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      },
    ),
    fees: t.String({ example: '182485', description: 'Fees of the transaction in Lovelaces' }),
    deposit: t.String({ example: '0', description: 'Deposit within the transaction in Lovelaces' }),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 433,
      description: 'Size of the transaction in Bytes',
    }),
    invalid_before: t.Union([
      t.String({
        example: null,
        description: 'Left (included) endpoint of the timelock validity intervals',
      }),
      t.Null(),
    ]),
    invalid_hereafter: t.Union([
      t.String({
        example: '13885913',
        description: 'Right (excluded) endpoint of the timelock validity intervals',
      }),
      t.Null(),
    ]),
    utxo_count: t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description: 'Count of UTXOs within the transaction',
    }),
    withdrawal_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of the withdrawals within the transaction',
    }),
    mir_cert_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of the MIR certificates within the transaction',
    }),
    delegation_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of the delegations within the transaction',
    }),
    stake_cert_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of the stake keys (de)registration within the transaction',
    }),
    pool_update_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'Count of the stake pool registration and update certificates within the transaction',
    }),
    pool_retire_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of the stake pool retirement certificates within the transaction',
    }),
    asset_mint_or_burn_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of asset mints and burns within the transaction',
    }),
    redeemer_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Count of redeemers within the transaction',
    }),
    valid_contract: t.Boolean({
      example: true,
      description: 'True if contract script passed validation',
    }),
  }),
  inputs: t.Array(
    t.Object({
      address: t.Optional(
        t.String({
          example:
            'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
          description: 'Input address',
        }),
      ),
      tx_hash: t.String({
        example: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0',
        description: 'Hash of the UTXO transaction',
      }),
      output_index: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'UTXO index in the transaction',
      }),
      collateral: t.Boolean({
        example: false,
        description: 'Whether the input is a collateral consumed on script validation failure',
      }),
      reference: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the input is a reference transaction input',
        }),
      ),
    }),
  ),
  outputs: t.Array(
    t.Object({
      address: t.String({
        example:
          'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
        description: 'Output address',
      }),
      amount: t.Array(
        t.Object(
          {
            unit: t.String({ description: 'The unit of the value' }),
            quantity: t.String({ description: 'The quantity of the unit' }),
          },
          { description: 'The sum of all the UTXO per asset' },
        ),
        {
          example: [
            { unit: 'lovelace', quantity: '42000000' },
            {
              unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
              quantity: '12',
            },
          ],
        },
      ),
      output_index: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'UTXO index in the transaction',
      }),
      data_hash: t.Union([
        t.String({
          example: '9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710',
          description: 'The hash of the transaction output datum',
        }),
        t.Null(),
      ]),
      inline_datum: t.Union([
        t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
        t.Null(),
      ]),
      collateral: t.Boolean({
        example: false,
        description: 'Whether the output is a collateral output',
      }),
      reference_script_hash: t.Union([
        t.String({
          example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
          description: 'The hash of the reference script of the output',
        }),
        t.Null(),
      ]),
    }),
  ),
  redeemers: t.Optional(
    t.Array(
      t.Object({
        tx_index: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'Index of the redeemer within the transaction',
        }),
        purpose: t.UnionEnum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'], {
          example: 'spend',
          description: 'Validation purpose',
          default: undefined,
        }),
        unit_mem: t.String({
          example: '1700',
          description: 'The budget in Memory to run a script',
        }),
        unit_steps: t.String({
          example: '476468',
          description: 'The budget in CPU steps to run a script',
        }),
      }),
    ),
  ),
})

export const MempoolAddressesContentSchema = t.Array(
  t.Object({ tx_hash: t.String({ description: 'Hash of the transaction' }) }),
  { example: [{ tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0' }] },
)

export const TxMetadataLabelsSchema = t.Array(
  t.Object({
    label: t.String({ description: 'Metadata label' }),
    cip10: t.Union([t.String({ description: 'CIP10 defined description' }), t.Null()]),
    count: t.String({ description: 'The count of metadata entries with a specific label' }),
  }),
  {
    example: [
      { label: '1990', cip10: null, count: '1' },
      { label: '1967', cip10: 'nut.link metadata oracles registry', count: '3' },
      { label: '1968', cip10: 'nut.link metadata oracles data points', count: '16321' },
    ],
  },
)

export const TxMetadataLabelJsonSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Transaction hash that contains the specific metadata' }),
    json_metadata: t.Union(
      [
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.Boolean(),
        t.Null(),
      ],
      { description: 'Content of the JSON metadata' },
    ),
  }),
  {
    example: [
      {
        tx_hash: '257d75c8ddb0434e9b63e29ebb6241add2b835a307aa33aedba2effe09ed4ec8',
        json_metadata: { ADAUSD: [{ value: '0.10409800535729975', source: 'ergoOracles' }] },
      },
      {
        tx_hash: 'e865f2cc01ca7381cf98dcdc4de07a5e8674b8ea16e6a18e3ed60c186fde2b9c',
        json_metadata: { ADAUSD: [{ value: '0.15409850555139935', source: 'ergoOracles' }] },
      },
      {
        tx_hash: '4237501da3cfdd53ade91e8911e764bd0699d88fd43b12f44a1f459b89bc91be',
        json_metadata: null,
      },
    ],
  },
)

export const TxMetadataLabelCborSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Transaction hash that contains the specific metadata' }),
    cbor_metadata: t.Union([
      t.String({ description: 'Content of the CBOR metadata', deprecated: true }),
      t.Null(),
    ]),
    metadata: t.Union([t.String({ description: 'Content of the CBOR metadata in hex' }), t.Null()]),
  }),
  {
    example: [
      {
        tx_hash: '257d75c8ddb0434e9b63e29ebb6241add2b835a307aa33aedba2effe09ed4ec8',
        cbor_metadata: null,
        metadata: null,
      },
      {
        tx_hash: 'e865f2cc01ca7381cf98dcdc4de07a5e8674b8ea16e6a18e3ed60c186fde2b9c',
        cbor_metadata: null,
        metadata: null,
      },
      {
        tx_hash: '4237501da3cfdd53ade91e8911e764bd0699d88fd43b12f44a1f459b89bc91be',
        cbor_metadata: '\\xa100a16b436f6d62696e6174696f6e8601010101010c',
        metadata: 'a100a16b436f6d62696e6174696f6e8601010101010c',
      },
    ],
  },
)

export const AddressContentSchema = t.Object({
  address: t.String({
    example:
      'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
    description: 'Bech32 encoded addresses',
  }),
  amount: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      { description: 'The sum of all the UTXO per asset' },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  stake_address: t.Union([
    t.String({
      example: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
      description: 'Stake address that controls the key',
    }),
    t.Null(),
  ]),
  type: t.UnionEnum(['byron', 'shelley'], {
    example: 'shelley',
    description: 'Address era',
    default: undefined,
  }),
  script: t.Boolean({ example: false, description: 'True if this is a script address' }),
})

export const AddressContentExtendedSchema = t.Object({
  address: t.String({
    example:
      'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
    description: 'Bech32 encoded addresses',
  }),
  amount: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
        decimals: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Number of decimal places of the asset unit. Primary data source is CIP68 reference NFT with a fallback to off-chain metadata.',
          }),
          t.Null(),
        ]),
        has_nft_onchain_metadata: t.Boolean({
          description: 'True if the latest minting transaction includes metadata (best-effort)',
        }),
      },
      { description: 'The sum of all the UTXO per asset' },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000', decimals: 6, has_nft_onchain_metadata: false },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
          decimals: null,
          has_nft_onchain_metadata: true,
        },
      ],
    },
  ),
  stake_address: t.Union([
    t.String({
      example: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
      description: 'Stake address that controls the key',
    }),
    t.Null(),
  ]),
  type: t.UnionEnum(['byron', 'shelley'], {
    example: 'shelley',
    description: 'Address era',
    default: undefined,
  }),
  script: t.Boolean({ example: false, description: 'True if this is a script address' }),
})

export const AddressContentTotalSchema = t.Object({
  address: t.String({
    example:
      'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
    description: 'Bech32 encoded address',
  }),
  received_sum: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      { description: 'The sum of all the UTXO per asset' },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  sent_sum: t.Array(
    t.Object(
      {
        unit: t.String({ description: 'The unit of the value' }),
        quantity: t.String({ description: 'The quantity of the unit' }),
      },
      { description: 'The sum of all the UTXO per asset' },
    ),
    {
      example: [
        { unit: 'lovelace', quantity: '42000000' },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '12',
        },
      ],
    },
  ),
  tx_count: t.Integer({
    maximum: 9007199254740991,
    example: 12,
    description: 'Count of all transactions on the address',
  }),
})

export const AddressUtxoContentSchema = t.Array(
  t.Object({
    address: t.String({
      example:
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      description: 'Bech32 encoded addresses - useful when querying by payment_cred',
    }),
    tx_hash: t.String({ description: 'Transaction hash of the UTXO' }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
      deprecated: true,
    }),
    output_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
    }),
    amount: t.Array(
      t.Object(
        {
          unit: t.String({ description: 'The unit of the value' }),
          quantity: t.String({ description: 'The quantity of the unit' }),
        },
        { description: 'The sum of all the UTXO per asset' },
      ),
    ),
    block: t.String({ description: 'Block hash of the UTXO' }),
    data_hash: t.Union([
      t.String({ description: 'The hash of the transaction output datum' }),
      t.Null(),
    ]),
    inline_datum: t.Union([
      t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
      t.Null(),
    ]),
    reference_script_hash: t.Union([
      t.String({
        example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
        description: 'The hash of the reference script of the output',
      }),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '39a7a284c2a0948189dc45dec670211cd4d72f7b66c5726c08d9b3df11e44d58',
        output_index: 0,
        amount: [{ unit: 'lovelace', quantity: '42000000' }],
        block: '7eb8e27d18686c7db9a18f8bbcfe34e3fed6e047afaa2d969904d15e934847e6',
        data_hash: '9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710',
        inline_datum: null,
        reference_script_hash: null,
      },
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '4c4e67bafa15e742c13c592b65c8f74c769cd7d9af04c848099672d1ba391b49',
        output_index: 0,
        amount: [{ unit: 'lovelace', quantity: '729235000' }],
        block: '953f1b80eb7c11a7ffcd67cbd4fde66e824a451aca5a4065725e5174b81685b7',
        data_hash: null,
        inline_datum: null,
        reference_script_hash: null,
      },
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '768c63e27a1c816a83dc7b07e78af673b2400de8849ea7e7b734ae1333d100d2',
        output_index: 1,
        amount: [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
        block: '5c571f83fe6c784d3fbc223792627ccf0eea96773100f9aedecf8b1eda4544d7',
        data_hash: null,
        inline_datum: null,
        reference_script_hash: null,
      },
    ],
  },
)

export const AddressTxsContentSchema = t.Array(
  t.String({ description: 'Hash of the transaction' }),
  {
    example: [
      '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
      '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dde628516157f0',
    ],
  },
)

export const AddressTransactionsContentSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction' }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Transaction index within the block',
    }),
    block_height: t.Integer({ maximum: 9007199254740991, description: 'Block height' }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      description: 'Block creation time in UNIX time',
    }),
  }),
  {
    example: [
      {
        tx_hash: '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
        tx_index: 6,
        block_height: 69,
        block_time: 1635505891,
      },
      {
        tx_hash: '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
        tx_index: 9,
        block_height: 4547,
        block_time: 1635505987,
      },
      {
        tx_hash: 'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
        tx_index: 0,
        block_height: 564654,
        block_time: 1834505492,
      },
    ],
  },
)

export const PoolListSchema = t.Array(t.String({ description: 'Bech32 encoded pool ID' }), {
  example: [
    'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
    'pool1hn7hlwrschqykupwwrtdfkvt2u4uaxvsgxyh6z63703p2knj288',
    'pool1ztjyjfsh432eqetadf82uwuxklh28xc85zcphpwq6mmezavzad2',
  ],
})

export const PoolListExtendedSchema = t.Array(
  t.Object({
    pool_id: t.String({
      example: 'pool1z5uqdk7dzdxaae5633fqfcu2eqzy3a3rgtuvy087fdld7yws0xt',
      description: 'Bech32 encoded pool ID',
    }),
    hex: t.String({
      example: '0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735',
      description: 'Hexadecimal pool ID.',
    }),
    active_stake: t.String({ example: '4200000000', description: 'Active delegated amount' }),
    live_stake: t.String({ example: '6900000000', description: 'Currently delegated amount' }),
    live_saturation: t.Number({ example: 0.93 }),
    blocks_minted: t.Integer({
      maximum: 9007199254740991,
      example: 69,
      description: 'Total minted blocks',
    }),
    declared_pledge: t.String({
      example: '5000000000',
      description: 'Stake pool certificate pledge',
    }),
    margin_cost: t.Number({ example: 0.05, description: 'Margin tax cost of the stake pool' }),
    fixed_cost: t.String({ example: '340000000', description: 'Fixed tax cost of the stake pool' }),
    metadata: t.Union([
      t.Object({
        url: t.Union([
          t.String({
            example: 'https://stakenuts.com/mainnet.json',
            description: 'URL to the stake pool metadata',
          }),
          t.Null(),
        ]),
        hash: t.Union([
          t.String({
            example: '47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c',
            description: 'Hash of the metadata file',
          }),
          t.Null(),
        ]),
        error: t.Optional(
          t.Object(
            {
              code: t.UnionEnum(
                [
                  'HASH_MISMATCH',
                  'CONNECTION_ERROR',
                  'HTTP_RESPONSE_ERROR',
                  'DECODE_ERROR',
                  'SIZE_EXCEEDED',
                  'UNKNOWN_ERROR',
                ],
                { description: 'Stable machine-readable error code.', default: undefined },
              ),
              message: t.String({ description: 'Human-readable description of the error.' }),
            },
            { description: 'Present when metadata could not be fetched or validated.' },
          ),
        ),
        ticker: t.Union([
          t.String({ example: 'NUTS', description: 'Ticker of the stake pool' }),
          t.Null(),
        ]),
        name: t.Union([
          t.String({ example: 'Stake Nuts', description: 'Name of the stake pool' }),
          t.Null(),
        ]),
        description: t.Union([
          t.String({ example: 'The best pool ever', description: 'Description of the stake pool' }),
          t.Null(),
        ]),
        homepage: t.Union([
          t.String({
            example: 'https://stakentus.com/',
            description: 'Home page of the stake pool',
          }),
          t.Null(),
        ]),
      }),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        pool_id: 'pool19u64770wqp6s95gkajc8udheske5e6ljmpq33awxk326zjaza0q',
        hex: '2f355f79ee007502d116ecb07e36f985b34cebf2d84118f5c6b455a1',
        active_stake: '1541200000',
        live_stake: '1541400000',
        blocks_minted: { type: 'integer', example: 69, description: 'Total minted blocks' },
        live_saturation: { type: 'number', example: 0.93 },
        declared_pledge: {
          type: 'string',
          example: '5000000000',
          description: 'Stake pool certificate pledge',
        },
        margin_cost: {
          type: 'number',
          example: 0.05,
          description: 'Margin tax cost of the stake pool',
        },
        fixed_cost: {
          type: 'string',
          example: '340000000',
          description: 'Fixed tax cost of the stake pool',
        },
        metadata: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              nullable: true,
              example: 'https://stakenuts.com/mainnet.json',
              description: 'URL to the stake pool metadata',
            },
            hash: {
              type: 'string',
              nullable: true,
              example: '47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c',
              description: 'Hash of the metadata file',
            },
            ticker: {
              type: 'string',
              nullable: true,
              example: 'NUTS',
              description: 'Ticker of the stake pool',
            },
            name: {
              type: 'string',
              nullable: true,
              example: 'Stake Nuts',
              description: 'Name of the stake pool',
            },
            description: {
              type: 'string',
              nullable: true,
              example: 'The best pool ever',
              description: 'Description of the stake pool',
            },
            homepage: {
              type: 'string',
              nullable: true,
              example: 'https://stakentus.com/',
              description: 'Home page of the stake pool',
            },
          },
        },
      },
      {
        pool_id: 'pool1dvla4zq98hpvacv20snndupjrqhuc79zl6gjap565nku6et5zdx',
        hex: '6b3fda88053dc2cee18a7c2736f032182fcc78a2fe912e869aa4edcd',
        active_stake: '22200000',
        live_stake: '48955550',
        blocks_minted: { type: 'integer', example: 69, description: 'Total minted blocks' },
        live_saturation: { type: 'number', example: 0.93 },
        declared_pledge: {
          type: 'string',
          example: '5000000000',
          description: 'Stake pool certificate pledge',
        },
        margin_cost: {
          type: 'number',
          example: 0.05,
          description: 'Margin tax cost of the stake pool',
        },
        fixed_cost: {
          type: 'string',
          example: '340000000',
          description: 'Fixed tax cost of the stake pool',
        },
        metadata: null,
      },
      {
        pool_id: 'pool1wvccajt4eugjtf3k0ja3exjqdj7t8egsujwhcw4tzj4rzsxzw5w',
        hex: '73318ec975cf1125a6367cbb1c9a406cbcb3e510e49d7c3aab14aa31',
        active_stake: '9989541215',
        live_stake: '168445464878',
        blocks_minted: { type: 'integer', example: 69, description: 'Total minted blocks' },
        live_saturation: { type: 'number', example: 0.93 },
        declared_pledge: {
          type: 'string',
          example: '5000000000',
          description: 'Stake pool certificate pledge',
        },
        margin_cost: {
          type: 'number',
          example: 0.05,
          description: 'Margin tax cost of the stake pool',
        },
        fixed_cost: {
          type: 'string',
          example: '340000000',
          description: 'Fixed tax cost of the stake pool',
        },
        metadata: null,
      },
    ],
  },
)

export const PoolListRetireSchema = t.Array(
  t.Object({
    pool_id: t.String({
      example: 'pool1z5uqdk7dzdxaae5633fqfcu2eqzy3a3rgtuvy087fdld7yws0xt',
      description: 'Bech32 encoded pool ID',
    }),
    epoch: t.Integer({
      maximum: 9007199254740991,
      example: 242,
      description: 'Retirement epoch number',
    }),
  }),
  {
    example: [
      { pool_id: 'pool19u64770wqp6s95gkajc8udheske5e6ljmpq33awxk326zjaza0q', epoch: 225 },
      { pool_id: 'pool1dvla4zq98hpvacv20snndupjrqhuc79zl6gjap565nku6et5zdx', epoch: 215 },
      { pool_id: 'pool1wvccajt4eugjtf3k0ja3exjqdj7t8egsujwhcw4tzj4rzsxzw5w', epoch: 231 },
    ],
  },
)

export const PoolSchema = t.Object({
  pool_id: t.String({
    example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
    description: 'Bech32 pool ID',
  }),
  hex: t.String({
    example: '0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735',
    description: 'Hexadecimal pool ID.',
  }),
  vrf_key: t.String({
    example: '0b5245f9934ec2151116fb8ec00f35fd00e0aa3b075c4ed12cce440f999d8233',
    description: 'VRF key hash',
  }),
  blocks_minted: t.Integer({
    maximum: 9007199254740991,
    example: 69,
    description: 'Total minted blocks',
  }),
  blocks_epoch: t.Integer({
    maximum: 9007199254740991,
    example: 4,
    description: 'Number of blocks minted in the current epoch',
  }),
  live_stake: t.String({ example: '6900000000' }),
  live_size: t.Number({ example: 0.42 }),
  live_saturation: t.Number({ example: 0.93 }),
  live_delegators: t.Number({ example: 127 }),
  active_stake: t.String({ example: '4200000000' }),
  active_size: t.Number({ example: 0.43 }),
  declared_pledge: t.String({
    example: '5000000000',
    description: 'Stake pool certificate pledge',
  }),
  live_pledge: t.String({ example: '5000000001', description: 'Stake pool current pledge' }),
  margin_cost: t.Number({ example: 0.05, description: 'Margin tax cost of the stake pool' }),
  fixed_cost: t.String({ example: '340000000', description: 'Fixed tax cost of the stake pool' }),
  reward_account: t.String({
    example: 'stake1uxkptsa4lkr55jleztw43t37vgdn88l6ghclfwuxld2eykgpgvg3f',
    description: 'Bech32 reward account of the stake pool',
  }),
  owners: t.Array(t.String({ description: 'Bech32 accounts of the pool owners' }), {
    example: ['stake1u98nnlkvkk23vtvf9273uq7cph5ww6u2yq2389psuqet90sv4xv9v'],
  }),
  registration: t.Array(
    t.String({ description: 'Hash of the transaction including registration' }),
    {
      example: [
        '9f83e5484f543e05b52e99988272a31da373f3aab4c064c76db96643a355d9dc',
        '7ce3b8c433bf401a190d58c8c483d8e3564dfd29ae8633c8b1b3e6c814403e95',
        '3e6e1200ce92977c3fe5996bd4d7d7e192bcb7e231bc762f9f240c76766535b9',
      ],
    },
  ),
  retirement: t.Array(
    t.String({
      example: '252f622976d39e646815db75a77289cf16df4ad2b287dd8e3a889ce14c13d1a8',
      description: 'Hash of the transaction including retirement',
    }),
  ),
  calidus_key: t.Union([
    t.Object(
      {
        id: t.String({
          example: 'calidus15yt3nqapz799tvp2lt8adttt29k6xa2xnltahn655tu4sgcph42p7',
          description: 'A Bech32-encoded identifier derived from the calidus public key',
        }),
        pub_key: t.String({
          example: '57758911253f6b31df2a87c10eb08a2c9b8450768cb8dd0d378d93f7c2e220f0',
          description:
            'The raw hexadecimal-encoded calidus public key used for verification purposes',
        }),
        nonce: t.Integer({
          maximum: 9007199254740991,
          example: 149292000,
          description:
            'A unique number used once to prevent replay attacks and ensure the uniqueness of the key registration',
        }),
        tx_hash: t.String({
          example: 'f45ed21c6bc1832cf7f11f4bd6ee47ca9684b4f6f8ff8a398aa2df065eac0ba8',
          description: 'The transaction hash that submitted the Calidus key registration',
        }),
        block_height: t.Integer({
          maximum: 9007199254740991,
          example: 11548408,
          description: 'The block height at which this key registration was recorded',
        }),
        block_time: t.Integer({
          maximum: 9007199254740991,
          example: 1740858988,
          description: 'Block time of the key registration',
        }),
        epoch: t.Integer({
          maximum: 9007199254740991,
          example: 543,
          description: 'Epoch number of the key registration',
        }),
      },
      { description: 'Last valid Calidus key for the pool' },
    ),
    t.Null(),
  ]),
})

export const PoolHistorySchema = t.Array(
  t.Object({
    epoch: t.Integer({ maximum: 9007199254740991, example: 233, description: 'Epoch number' }),
    blocks: t.Integer({
      maximum: 9007199254740991,
      example: 22,
      description: 'Number of blocks created by pool',
    }),
    active_stake: t.String({
      example: '20485965693569',
      description: 'Active (Snapshot of live stake 2 epochs ago) stake in Lovelaces',
    }),
    active_size: t.Number({
      example: 1.2345,
      description: 'Pool size (percentage) of overall active stake at that epoch',
    }),
    delegators_count: t.Integer({
      maximum: 9007199254740991,
      example: 115,
      description: 'Number of delegators for epoch',
    }),
    rewards: t.String({
      example: '206936253674159',
      description: 'Total rewards received before distribution to delegators',
    }),
    fees: t.String({ example: '1290968354', description: 'Pool operator rewards' }),
  }),
)

export const PoolMetadataSchema = t.Object({
  pool_id: t.String({
    example: 'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
    description: 'Bech32 pool ID',
  }),
  hex: t.String({
    example: '0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735',
    description: 'Hexadecimal pool ID',
  }),
  url: t.Union([
    t.String({
      example: 'https://stakenuts.com/mainnet.json',
      description: 'URL to the stake pool metadata',
    }),
    t.Null(),
  ]),
  hash: t.Union([
    t.String({
      example: '47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c',
      description: 'Hash of the metadata file',
    }),
    t.Null(),
  ]),
  error: t.Optional(
    t.Object(
      {
        code: t.UnionEnum(
          [
            'HASH_MISMATCH',
            'CONNECTION_ERROR',
            'HTTP_RESPONSE_ERROR',
            'DECODE_ERROR',
            'SIZE_EXCEEDED',
            'UNKNOWN_ERROR',
          ],
          { description: 'Stable machine-readable error code.', default: undefined },
        ),
        message: t.String({ description: 'Human-readable description of the error.' }),
      },
      { description: 'Present when metadata could not be fetched or validated.' },
    ),
  ),
  ticker: t.Union([
    t.String({ example: 'NUTS', description: 'Ticker of the stake pool' }),
    t.Null(),
  ]),
  name: t.Union([
    t.String({ example: 'Stake Nuts', description: 'Name of the stake pool' }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({ example: 'The best pool ever', description: 'Description of the stake pool' }),
    t.Null(),
  ]),
  homepage: t.Union([
    t.String({ example: 'https://stakentus.com/', description: 'Home page of the stake pool' }),
    t.Null(),
  ]),
})

export const EmptyObjectSchema = t.Object({})

export const PoolRelaysSchema = t.Array(
  t.Object({
    ipv4: t.Union([
      t.String({ example: '4.4.4.4', description: 'IPv4 address of the relay' }),
      t.Null(),
    ]),
    ipv6: t.Union([
      t.String({
        example: 'https://stakenuts.com/mainnet.json',
        description: 'IPv6 address of the relay',
      }),
      t.Null(),
    ]),
    dns: t.Union([
      t.String({ example: 'relay1.stakenuts.com', description: 'DNS name of the relay' }),
      t.Null(),
    ]),
    dns_srv: t.Union([
      t.String({
        example: '_relays._tcp.relays.stakenuts.com',
        description: 'DNS SRV entry of the relay',
      }),
      t.Null(),
    ]),
    port: t.Integer({
      maximum: 9007199254740991,
      example: 3001,
      description: 'Network port of the relay',
    }),
  }),
)

export const PoolDelegatorsSchema = t.Array(
  t.Object({
    address: t.String({ description: 'Bech32 encoded stake addresses' }),
    live_stake: t.String({ description: 'Currently delegated amount' }),
  }),
  {
    example: [
      {
        address: 'stake1ux4vspfvwuus9uwyp5p3f0ky7a30jq5j80jxse0fr7pa56sgn8kha',
        live_stake: '1137959159981411',
      },
      {
        address: 'stake1uylayej7esmarzd4mk4aru37zh9yz0luj3g9fsvgpfaxulq564r5u',
        live_stake: '16958865648',
      },
      {
        address: 'stake1u8lr2pnrgf8f7vrs9lt79hc3sxm8s2w4rwvgpncks3axx6q93d4ck',
        live_stake: '18605647',
      },
    ],
  },
)

export const PoolBlocksSchema = t.Array(t.String({ description: 'Block hashes' }), {
  example: [
    'd8982ca42cfe76b747cc681d35d671050a9e41e9cfe26573eb214e94fe6ff21d',
    '026436c539e2ce84c7f77ffe669f4e4bbbb3b9c53512e5857dcba8bb0b4e9a8c',
    'bcc8487f419b8c668a18ea2120822a05df6dfe1de1f0fac3feba88cf760f303c',
    '86bf7b4a274e0f8ec9816171667c1b4a0cfc661dc21563f271acea9482b62df7',
  ],
})

export const PoolUpdatesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Transaction ID' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Certificate within the transaction',
    }),
    action: t.UnionEnum(['registered', 'deregistered'], {
      description: 'Action in the certificate',
      default: undefined,
    }),
  }),
  {
    example: [
      {
        tx_hash: '6804edf9712d2b619edb6ac86861fe93a730693183a262b165fcc1ba1bc99cad',
        cert_index: 0,
        action: 'registered',
      },
      {
        tx_hash: '9c190bc1ac88b2ab0c05a82d7de8b71b67a9316377e865748a89d4426c0d3005',
        cert_index: 0,
        action: 'deregistered',
      },
      {
        tx_hash: 'e14a75b0eb2625de7055f1f580d70426311b78e0d36dd695a6bdc96c7b3d80e0',
        cert_index: 1,
        action: 'registered',
      },
    ],
  },
)

export const PoolVotesSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the proposal transaction.' }),
    cert_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the certificate within the proposal transaction.',
    }),
    vote: t.UnionEnum(['yes', 'no', 'abstain'], {
      description: 'The Vote. Can be one of yes, no, abstain.',
      default: undefined,
    }),
  }),
  {
    example: [
      {
        tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
        cert_index: 2,
        vote: 'yes',
      },
    ],
  },
)

export const AssetsSchema = t.Array(
  t.Object({
    asset: t.String({ description: 'Asset identifier' }),
    quantity: t.String({ description: 'Current asset quantity' }),
  }),
  {
    example: [
      {
        asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
        quantity: '1',
      },
      {
        asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e75d',
        quantity: '100000',
      },
      {
        asset: '6804edf9712d2b619edb6ac86861fe93a730693183a262b165fcc1ba1bc99cad',
        quantity: '18605647',
      },
    ],
  },
)

export const AssetSchema = t.Object({
  asset: t.String({
    example: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
    description: 'Hex-encoded asset full name',
  }),
  policy_id: t.String({
    example: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a7',
    description: 'Policy ID of the asset',
  }),
  asset_name: t.Union([
    t.String({ example: '6e7574636f696e', description: 'Hex-encoded asset name of the asset' }),
    t.Null(),
  ]),
  fingerprint: t.String({
    example: 'asset1pkpwyknlvul7az0xx8czhl60pyel45rpje4z8w',
    description: 'CIP14 based user-facing fingerprint',
  }),
  quantity: t.String({ example: '12000', description: 'Current asset quantity' }),
  initial_mint_tx_hash: t.String({
    example: '6804edf9712d2b619edb6ac86861fe93a730693183a262b165fcc1ba1bc99cad',
    description: 'ID of the initial minting transaction',
  }),
  mint_or_burn_count: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Count of mint and burn transactions',
  }),
  onchain_metadata: t.Union([
    t.Object(
      {},
      {
        description:
          'On-chain metadata which SHOULD adhere to the valid standards,\nbased on which we perform the look up and display the asset\n(best effort)\n',
      },
    ),
    t.Null(),
  ]),
  onchain_metadata_standard: t.Optional(
    t.Union([
      t.UnionEnum(['CIP25v1', 'CIP25v2', 'CIP68v1', 'CIP68v2', 'CIP68v3'], {
        description:
          'If on-chain metadata passes validation, we display the standard\nunder which it is valid\n',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  onchain_metadata_extra: t.Optional(
    t.Union([t.String({ description: 'Arbitrary plutus data (CIP68).\n' }), t.Null()]),
  ),
  metadata: t.Union([
    t.Object(
      {
        name: t.String({ example: 'nutcoin', description: 'Asset name' }),
        description: t.String({ example: 'The Nut Coin', description: 'Asset description' }),
        ticker: t.Union([t.String({ example: 'nutc' }), t.Null()]),
        url: t.Union([
          t.String({ example: 'https://www.stakenuts.com/', description: 'Asset website' }),
          t.Null(),
        ]),
        logo: t.Union([
          t.String({
            example:
              'iVBORw0KGgoAAAANSUhEUgAAADAAAAAoCAYAAAC4h3lxAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QA/wD/AP+gvaeTAAAAB3RJTUUH5QITCDUPjqwFHwAAB9xJREFUWMPVWXtsU9cZ/8499/r6dZ3E9rUdO7ZDEgglFWO8KaOsJW0pCLRKrN1AqqYVkqoqrYo0ja7bpElru1WairStFKY9WzaE1E1tx+jokKqwtqFNyhKahEJJyJNgJ37E9r1+3HvO/sFR4vhx7SBtfH/F3/l93/f7ne/4PBxEKYU72dj/ZfH772v1TU+HtqbTaX8wOO01GPQpRVH7JEm+vGHDuq6z7/8jUSoHKtaBKkEUFUXdajDy1hUrmrs6zn/wWS7m7pZVjMUirKGUTnzc+e9xLcTrPPVfZzDz06Sc2lyQGEIyAPzT7Xa+dvE/3e+XLaCxoflHsVj8MAAYs74aa/WHoenwvpkZKeFy2Z5NJlOPUkqXZccFwSSrKjlyffjLH+TL6XTUGTGL/6hklD3ldIrj2M5MRmkLBMcvaRLQ1Nj88sxM/HCBfMP+eu/OYGDqe6l0WmpoqJ/88upgrU7HrQNA/cFg6MlkKiLlBtVUO40cx54BgHvLIT/HJLvdeqh/4NKxogKWN7fsCoUi7xTLxLJ4vLq6ak//wKVOrdXtttrTDMPsqJA8AAAwDErdu3VL3alTf5ma9eWCpoKhn5dKpCiqJxicPucQPVu0FHaInn35yHMcKwPAa4SQ3QCwFgDWUko3qSr5vqqSgTypuEg4Mo/zvA74/Y0rZSnZU8akSHV17k2fXfy0txjI5224kEym1s/1EUI7LBbztweHrkzkizn49LP6U6feepFSeggAQK/n04SQZ8bGrxdeQjZrbRvGzLH5hcibRqOhPplMfS1fIY5jz4xPDBdcGggho2h3z9sOLRazdG3wqp9SMgUlzGZ17SSEPsRx7J8CwfGu3PF57WhqqjfN/VxVJUxKUrIdITAXKpDJKFscosdfaFy0u+/K9aXTmXe0kAcAmA5Nng5Hbj6Tj/wCAYFAcN7uEY3GXGazMSHLqVVFapgBoMPna9yqhRAAgCTJMa3YUjZPgNFkSlWYx5eUkx+0tKx83V3rF+cVYJjruWCe133DIXqMmrNrFSDabRcWkywYmG5XFOW6aHcfb9324CoAgMmbo9MIoXkneCajiAihV/c/8eSiBSw4BxyiZxQA6m7H7FBKT2CMn2MY5jFFUX6ZO+5w2j8aHZ7YH40FByrJD5DnHGAY5uTtIA8AgBDaR4F2Yxb3WizCgmtA4ObUPSazodduqz3Suu0hf0U1cjvgdNSJ1dWWveFwdDUAtAiC2Uopdcdi8c9Zlh3GmDGl05mtAKAvo47EcdwThJCjqqpWFxALlNITomg73tff21GRAJez7iVK4WGGYfoJIQduBsbm7UrLm1ueCoUiv65kpiilw1ZbzcFoZOYoIcRTAn6eYZgXJm+Oni+Vd3YJbdyweSch9HlK6SpVVfcyDDq7Yf3m2XPBIXraKyV/a4b9UkLawbLsZgB4rwR8CyGkw13r+5fX27BckwBAEJ47oKpk8+DgUIdod7fV1vqOAMDrlZLPmqKoB+rrvXIgOP6w0WjYy3Ls5RL4bUk52bVm9fqnCk7M3CXU2ND8+MxM7BcIIftiyRYyntcdHh0bmr0wfmXl6p2SJB2KRmP3l4j7zejYUFtRAQAAgslm1Bv4nyGEDpYiIwjmjw0G/RjP866JiclNqqqWfKLq9fyZkdHBBXcnl9O71GDgD8bj0ncRQqZ8sRgzL9yYHH2pqICsOUTPLgA4CXNeZFmzWIS/YhYfjUZmvqPjuceSckrz25pS2h2cmlhbaBwhzr6kfsnL8Xhif55YYFl23Y3Jkdl7EVMoUSA4/q6qqNsBIPd11e52u45FwtG3CSH7yiEPAGC1Vt9dXGBmanDoygFLlbAjtzZCCMyC6VeaOpA1l9N7l1kwtauKaozHE28YTQaQpeR7+TqjxXheR0fHhhgt2CX1S3clEtKC16HL5djYe+niBU0CcmYA2W21/Qih5ZqDcoxlMZ24MaJJAABA87IVJ8Lh6N65Pr1B/+LIyLUfAhRZQvnM6ah7ZDHkAQB0vK6/HHxNTc2ruT5Zkldn/y5LACFk+2LIAwAwCGl6yGSt88KHXbmrBCHkqEgAz+vWLFZALJb4qNwYhFDhCSknkSwnQ4sVgDFeWg7+gQe2r1tAmkGTFQlACHWVg89nhJA9ot3dphV/eeCLp/Pw6K5IQP0S39uLFXCLwDG7zf1cKZxD9LSlUunHc/12u/2t2Vzl/rzu8zb8PZlM7bwdQgDgPK/nX2nddt+53//ht3LW2dS0fF0iLj2vquojuQFmwXRucPBKa8UCmpe1iOFwpAsAfLdJBFBKwVIlXJ2JxqKCxbwyHkvoCkAlv9/71U+7Oq+UJWDZ0hViJBL1cRynbNq0sSeeiPl6ei4NqIqq6TSmlB7X6bjuTEY5pgWfzwxGPZhMpt39/b3vzvWXFGCzulZjjM/DrauDwcAr8bjcgzGjZUuVBMH8k2uDX7wCAFDr8n2LEPI7SqmhTP6SzVbz6MDlz0/nDpT8EmOM22HOvUeWU2wp8iyLgRL6hk7Hrc2SBwC4MTlykmXZRozxn00mbVcphNA5jJmV+chr6oDd5l6jN/A/TqfSuwEAGITGMIsvGo3GTwTB3Dc2NjGSxdZYq4VIOOoNBANnKE0XPXE3brjHOTQ08k2MmVZOxzVJCbkFIQSCYEphzPaFQuGzTpfjb319PZ8UFXin/5OvrHPg/9HueAH/BSUqOuNZm4fyAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIxLTAyLTE5VDA4OjUyOjI1KzAwOjAwCmFGlgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMS0wMi0xOVQwODo1MjoyMyswMDowMBjsyxAAAAAASUVORK5CYII=',
            description: 'Base64 encoded logo of the asset',
          }),
          t.Null(),
        ]),
        decimals: t.Union([
          t.Integer({
            maximum: 255,
            example: 6,
            description: 'Number of decimal places of the asset unit',
          }),
          t.Null(),
        ]),
      },
      {
        description:
          'Off-chain metadata fetched from GitHub based on network.\nMainnet: https://github.com/cardano-foundation/cardano-token-registry/\nTestnet: https://github.com/input-output-hk/metadata-registry-testnet/\n',
      },
    ),
    t.Null(),
  ]),
})

export const AssetHistorySchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction containing the asset action' }),
    action: t.UnionEnum(['minted', 'burned'], {
      description: 'Action executed upon the asset policy',
      default: undefined,
    }),
    amount: t.String({ description: 'Asset amount of the specific action' }),
  }),
  {
    example: [
      {
        tx_hash: '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        amount: '10',
        action: 'minted',
      },
      {
        tx_hash: '9c190bc1ac88b2ab0c05a82d7de8b71b67a9316377e865748a89d4426c0d3005',
        amount: '5',
        action: 'burned',
      },
      {
        tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dde628516157f0',
        amount: '5',
        action: 'burned',
      },
    ],
  },
)

export const AssetTxsSchema = t.Array(t.String({ description: 'Hash of the transaction' }), {
  example: [
    '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
    '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
    'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
  ],
})

export const AssetTransactionsSchema = t.Array(
  t.Object({
    tx_hash: t.String({ description: 'Hash of the transaction' }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      description: 'Transaction index within the block',
    }),
    block_height: t.Integer({ maximum: 9007199254740991, description: 'Block height' }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      example: 1635505891,
      description: 'Block creation time in UNIX time',
    }),
  }),
  {
    example: [
      {
        tx_hash: '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
        tx_index: 6,
        block_height: 69,
        block_time: 1635505891,
      },
      {
        tx_hash: '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
        tx_index: 9,
        block_height: 4547,
        block_time: 1635505987,
      },
      {
        tx_hash: 'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
        tx_index: 0,
        block_height: 564654,
        block_time: 1834505492,
      },
    ],
  },
)

export const AssetAddressesSchema = t.Array(
  t.Object({
    address: t.String({ description: 'Address containing the specific asset' }),
    quantity: t.String({ description: 'Asset quantity on the specific address' }),
  }),
  {
    example: [
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        quantity: '1',
      },
      {
        address:
          'addr1qyhr4exrgavdcn3qhfcc9f939fzsch2re5ry9cwvcdyh4x4re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qdpvhza',
        quantity: '100000',
      },
      {
        address:
          'addr1q8zup8m9ue3p98kxlxl9q8rnyan8hw3ul282tsl9s326dfj088lvedv4zckcj24arcpasr0gua4c5gq4zw2rpcpjk2lq8cmd9l',
        quantity: '18605647',
      },
    ],
  },
)

export const AssetUtxoContentSchema = t.Array(
  t.Object({
    address: t.String({
      example:
        'addr1qxfdlum57a0083mnth9y583jvdcv5a9nwj5lzv9v34t9tl7wmz90ahznykuhr4ykwvfrge8yc63c6lpf7345yd5h59nq885d05',
      description: 'Bech32 encoded address holding the UTxO',
    }),
    tx_hash: t.String({ description: 'Transaction hash of the UTXO' }),
    output_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
    }),
    amount: t.Array(
      t.Object(
        {
          unit: t.String({ description: 'The unit of the value' }),
          quantity: t.String({ description: 'The quantity of the unit' }),
        },
        { description: 'The sum of all the UTXO per asset' },
      ),
    ),
    block: t.String({ description: 'Block hash of the UTXO' }),
    block_height: t.Integer({
      maximum: 9007199254740991,
      example: 5804427,
      description: 'Block number of the UTXO',
    }),
    block_time: t.Integer({
      maximum: 9007199254740991,
      example: 1622754311,
      description: 'UNIX time of the block',
    }),
    data_hash: t.Union([
      t.String({ description: 'The hash of the transaction output datum' }),
      t.Null(),
    ]),
    inline_datum: t.Union([
      t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
      t.Null(),
    ]),
    inline_datum_json: t.Union([
      t.Object({}, { description: 'JSON representation of the inline datum' }),
      t.Null(),
    ]),
    reference_script_hash: t.Union([
      t.String({
        example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
        description: 'The hash of the reference script of the output',
      }),
      t.Null(),
    ]),
  }),
  {
    example: [
      {
        address:
          'addr1qxfdlum57a0083mnth9y583jvdcv5a9nwj5lzv9v34t9tl7wmz90ahznykuhr4ykwvfrge8yc63c6lpf7345yd5h59nq885d05',
        tx_hash: '47abf925faa462fe7ddbf906e65b4f8a27da52c3638ec4ee4fffb2298096aced',
        output_index: 0,
        amount: [
          { unit: 'lovelace', quantity: '1444443' },
          {
            unit: '750900e4999ebe0d58f19b634768ba25e525aaf12403bfe8fe130501424f4f4b',
            quantity: '1000',
          },
        ],
        block: '8dadf03917c51b36c7580a49162224f71845a5492976e0449319da6e8eea243e',
        block_height: 5804427,
        block_time: 1622754311,
        data_hash: null,
        inline_datum: null,
        inline_datum_json: null,
        reference_script_hash: null,
      },
    ],
  },
)

export const AssetPolicySchema = t.Array(
  t.Object({
    asset: t.String({ description: 'Concatenation of the policy_id and hex-encoded asset_name' }),
    quantity: t.String({ description: 'Current asset quantity' }),
  }),
  {
    example: [
      {
        asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
        quantity: '1',
      },
      { asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a766e', quantity: '100000' },
      {
        asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb574636f696e',
        quantity: '18605647',
      },
    ],
  },
)

export const ScriptsSchema = t.Array(
  t.Object({ script_hash: t.String({ description: 'Script hash' }) }),
  {
    example: [
      { script_hash: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1' },
      { script_hash: 'e1457a0c47dfb7a2f6b8fbb059bdceab163c05d34f195b87b9f2b30e' },
      { script_hash: 'a6e63c0ff05c96943d1cc30bf53112ffff0f34b45986021ca058ec54' },
    ],
  },
)

export const ScriptSchema = t.Object({
  script_hash: t.String({
    example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
    description: 'Script hash',
  }),
  type: t.UnionEnum(['timelock', 'plutusV1', 'plutusV2', 'plutusV3'], {
    example: 'plutusV1',
    description: 'Type of the script language',
    default: undefined,
  }),
  serialised_size: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 3119,
      description: 'The size of the CBOR serialised script, if a Plutus script',
    }),
    t.Null(),
  ]),
})

export const ScriptJsonSchema = t.Object(
  {
    json: t.Union(
      [
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.Boolean(),
        t.Null(),
      ],
      { description: 'JSON contents of the `timelock` script, null for `plutus` scripts' },
    ),
  },
  {
    example: {
      json: {
        type: 'atLeast',
        scripts: [
          { type: 'sig', keyHash: '654891a4db2ea44b5263f4079a33efa0358ba90769e3d8f86a4a0f81' },
          { type: 'sig', keyHash: '8685ad48f9bebb8fdb6447abbe140645e0bf743ff98da62e63e2147f' },
          { type: 'sig', keyHash: 'cb0f3b3f91693374ff7ce1d473cf6e721c7bab52b0737f04164e5a2d' },
        ],
        required: 2,
      },
    },
  },
)

export const ScriptCborSchema = t.Object(
  {
    cbor: t.Union([
      t.String({ description: 'CBOR contents of the `plutus` script, null for `timelocks`' }),
      t.Null(),
    ]),
  },
  { example: { cbor: '4e4d01000033222220051200120011' } },
)

export const ScriptRedeemersSchema = t.Array(
  t.Object({
    tx_hash: t.String({
      example: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0',
      description: 'Hash of the transaction',
    }),
    tx_index: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The index of the redeemer pointer in the transaction',
    }),
    purpose: t.UnionEnum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'], {
      example: 'spend',
      description: 'Validation purpose',
      default: undefined,
    }),
    redeemer_data_hash: t.String({
      example: '923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec',
      description: 'Datum hash of the redeemer',
    }),
    datum_hash: t.String({
      example: '923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec',
      description: 'Datum hash',
      deprecated: true,
    }),
    unit_mem: t.String({ example: '1700', description: 'The budget in Memory to run a script' }),
    unit_steps: t.String({
      example: '476468',
      description: 'The budget in CPU steps to run a script',
    }),
    fee: t.String({ example: '172033', description: 'The fee consumed to run the script' }),
  }),
)

export const ScriptUtxosSchema = t.Array(
  t.Object({
    address: t.String({
      example:
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      description: 'Bech32 encoded address of the UTXO holding the reference script',
    }),
    tx_hash: t.String({ description: 'Transaction hash of the UTXO' }),
    output_index: t.Integer({
      maximum: 9007199254740991,
      description: 'UTXO index in the transaction',
    }),
    amount: t.Array(
      t.Object(
        {
          unit: t.String({ description: 'The unit of the value' }),
          quantity: t.String({ description: 'The quantity of the unit' }),
        },
        { description: 'The sum of all the UTXO per asset' },
      ),
    ),
    block: t.String({ description: 'Block hash of the UTXO' }),
    data_hash: t.Union([
      t.String({ description: 'The hash of the transaction output datum' }),
      t.Null(),
    ]),
    inline_datum: t.Union([
      t.String({ example: '19a6aa', description: 'CBOR encoded inline datum' }),
      t.Null(),
    ]),
    reference_script_hash: t.String({
      example: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
      description:
        'The hash of the reference script of the output. Equals the queried script hash.',
    }),
  }),
  {
    example: [
      {
        address:
          'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
        tx_hash: '39a7a284c2a0948189dc45dec670211cd4d72f7b66c5726c08d9b3df11e44d58',
        output_index: 0,
        amount: [{ unit: 'lovelace', quantity: '42000000' }],
        block: '7eb8e27d18686c7db9a18f8bbcfe34e3fed6e047afaa2d969904d15e934847e6',
        data_hash: null,
        inline_datum: null,
        reference_script_hash: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1',
      },
    ],
  },
)

export const ScriptDatumSchema = t.Object(
  { json_value: t.Object({}, { description: 'JSON content of the datum' }) },
  { example: { json_value: { int: 42 } } },
)

export const ScriptDatumCborSchema = t.Object(
  { cbor: t.String({ description: 'CBOR serialized datum' }) },
  { example: { cbor: '19a6aa' } },
)

export const UtilsAddressesXpubSchema = t.Object(
  {
    xpub: t.String({ description: 'Script hash' }),
    role: t.Integer({ maximum: 9007199254740991, description: 'Account role' }),
    index: t.Integer({ maximum: 9007199254740991, description: 'Address index' }),
    address: t.String({ description: 'Derived address' }),
  },
  {
    example: [
      {
        xpub: 'd507c8f866691bd96e131334c355188b1a1d0b2fa0ab11545075aab332d77d9eb19657ad13ee581b56b0f8d744d66ca356b93d42fe176b3de007d53e9c4c4e7a',
        role: 0,
        index: 0,
        address:
          'addr1q90sqnljxky88s0jsnps48jd872p7znzwym0jpzqnax6qs5nfrlkaatu28n0qzmqh7f2cpksxhpc9jefx3wrl0a2wu8q5amen7',
      },
    ],
  },
)

export const MetricsSchema = t.Array(
  t.Object({
    time: t.Integer({
      maximum: 9007199254740991,
      description: 'Starting time of the call count interval (ends midnight UTC) in UNIX time',
    }),
    calls: t.Integer({
      maximum: 9007199254740991,
      description: 'Sum of all calls for a particular day',
    }),
  }),
  {
    example: [
      { time: 1612543884, calls: 42 },
      { time: 1614523884, calls: 6942 },
    ],
  },
)

export const MetricsEndpointsSchema = t.Array(
  t.Object({
    time: t.Integer({
      maximum: 9007199254740991,
      description: 'Starting time of the call count interval (ends midnight UTC) in UNIX time',
    }),
    calls: t.Integer({
      maximum: 9007199254740991,
      description: 'Sum of all calls for a particular day and endpoint',
    }),
    endpoint: t.String({ description: 'Endpoint parent name' }),
  }),
  {
    example: [
      { time: 1612543814, calls: 182, endpoint: 'block' },
      { time: 1612543814, calls: 42, endpoint: 'epoch' },
      { time: 1612543812, calls: 775, endpoint: 'block' },
      { time: 1612523884, calls: 4, endpoint: 'epoch' },
      { time: 1612553884, calls: 89794, endpoint: 'block' },
    ],
  },
)

export const NetworkSchema = t.Object({
  supply: t.Object({
    max: t.String({ example: '45000000000000000', description: 'Maximum supply in Lovelaces' }),
    total: t.String({
      example: '32890715183299160',
      description: 'Current total (max supply - reserves) supply in Lovelaces',
    }),
    circulating: t.String({
      example: '32412601976210393',
      description: 'Current circulating (UTXOs + withdrawables) supply in Lovelaces',
    }),
    locked: t.String({
      example: '125006953355',
      description: 'Current supply locked by scripts in Lovelaces',
    }),
    treasury: t.String({
      example: '98635632000000',
      description: 'Current supply locked in treasury',
    }),
    reserves: t.String({
      example: '46635632000000',
      description: 'Current supply locked in reserves',
    }),
  }),
  stake: t.Object({
    live: t.String({
      example: '23204950463991654',
      description: 'Current live stake in Lovelaces',
    }),
    active: t.String({
      example: '22210233523456321',
      description: 'Current active stake in Lovelaces',
    }),
  }),
})

export const NetworkErasSchema = t.Array(
  t.Object({
    start: t.Object(
      {
        time: t.Integer({
          maximum: 9007199254740991,
          description: 'Time in seconds relative to the start time of the network',
        }),
        slot: t.Integer({ maximum: 9007199254740991, description: 'Absolute slot number' }),
        epoch: t.Integer({ maximum: 9007199254740991, description: 'Epoch number' }),
      },
      { description: 'Start of the blockchain era,\nrelative to the start of the network\n' },
    ),
    end: t.Object(
      {
        time: t.Integer({
          maximum: 9007199254740991,
          description: 'Time in seconds relative to the start time of the network',
        }),
        slot: t.Integer({ maximum: 9007199254740991, description: 'Absolute slot number' }),
        epoch: t.Integer({ maximum: 9007199254740991, description: 'Epoch number' }),
      },
      { description: 'End of the blockchain era,\nrelative to the start of the network\n' },
    ),
    parameters: t.Object(
      {
        epoch_length: t.Integer({
          maximum: 9007199254740991,
          description: 'Epoch length in number of slots',
        }),
        slot_length: t.Integer({
          maximum: 9007199254740991,
          description: 'Slot length in seconds',
        }),
        safe_zone: t.Integer({
          maximum: 9007199254740991,
          description: 'Zone in which it is guaranteed that no hard fork can take place',
        }),
      },
      { description: 'Era parameters' },
    ),
  }),
  {
    example: [
      {
        start: { time: 0, slot: 0, epoch: 0 },
        end: { time: 89856000, slot: 4492800, epoch: 208 },
        parameters: { epoch_length: 21600, slot_length: 20, safe_zone: 4320 },
      },
      {
        start: { time: 89856000, slot: 4492800, epoch: 208 },
        end: { time: 101952000, slot: 16588800, epoch: 236 },
        parameters: { epoch_length: 432000, slot_length: 1, safe_zone: 129600 },
      },
    ],
  },
)
