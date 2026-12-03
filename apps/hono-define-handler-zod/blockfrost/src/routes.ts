import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssetOnchainMetadataCip25Schema = z
  .looseObject({
    name: z.string().meta({ description: 'Name of the asset', examples: ['My NFT token'] }),
    image: z
      .xor([z.string(), z.array(z.string())])
      .meta({
        description: 'URI(s) of the associated asset',
        examples: ['ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226'],
      }),
    description: z
      .xor([z.string(), z.array(z.string())])
      .meta({ description: 'Additional description', examples: ['My NFT token description'] })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] })
      .exactOptional(),
    files: z
      .array(
        z.looseObject({
          name: z
            .string()
            .meta({ description: 'Name of the file', examples: ['myimage'] })
            .exactOptional(),
          mediaType: z
            .string()
            .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] }),
          src: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description: 'URI pointing to a resource of this mime type',
              examples: ['My NFT token description'],
            }),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'On-chain metadata stored in the minting transaction under label 721,\nwhich adheres to https://cips.cardano.org/cips/cip25/\n',
  })

export type AssetOnchainMetadataCip25 = z.infer<typeof AssetOnchainMetadataCip25Schema>

export const OnchainMetadataCip25Schema = AssetOnchainMetadataCip25Schema

export type OnchainMetadataCip25 = z.infer<typeof OnchainMetadataCip25Schema>

export const AssetOnchainMetadataCip68Ft333Schema = z
  .looseObject({
    name: z.string().meta({ description: 'Name of the asset', examples: ['My FT token'] }),
    description: z
      .string()
      .meta({ description: 'Additional description', examples: ['My FT token description'] }),
    logo: z
      .string()
      .meta({
        description: 'URI(s) of the associated asset',
        examples: ['ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226'],
      })
      .exactOptional(),
    ticker: z
      .string()
      .meta({ description: 'Ticker', examples: ['TOK'] })
      .exactOptional(),
    decimals: z
      .number()
      .meta({ description: 'Number of decimals', examples: [8] })
      .exactOptional(),
  })
  .meta({
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 333 FT Standard https://cips.cardano.org/cips/cip68/\n',
  })

export type AssetOnchainMetadataCip68Ft333 = z.infer<typeof AssetOnchainMetadataCip68Ft333Schema>

export const OnchainMetadataCip68Ft333Schema = AssetOnchainMetadataCip68Ft333Schema

export type OnchainMetadataCip68Ft333 = z.infer<typeof OnchainMetadataCip68Ft333Schema>

export const AssetOnchainMetadataCip68Nft222Schema = z
  .looseObject({
    name: z.string().meta({ description: 'Name of the asset', examples: ['My NFT token'] }),
    image: z
      .string()
      .meta({
        description: 'URI(s) of the associated asset',
        examples: ['ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226'],
      }),
    description: z
      .string()
      .meta({ description: 'Additional description', examples: ['My NFT token description'] })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] })
      .exactOptional(),
    files: z
      .array(
        z.looseObject({
          name: z
            .string()
            .meta({ description: 'Name of the file', examples: ['myimage'] })
            .exactOptional(),
          mediaType: z
            .string()
            .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] }),
          src: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description: 'URI pointing to a resource of this mime type',
              examples: ['My NFT token description'],
            }),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  })

export type AssetOnchainMetadataCip68Nft222 = z.infer<typeof AssetOnchainMetadataCip68Nft222Schema>

export const OnchainMetadataCip68Nft222Schema = AssetOnchainMetadataCip68Nft222Schema

export type OnchainMetadataCip68Nft222 = z.infer<typeof OnchainMetadataCip68Nft222Schema>

export const AssetOnchainMetadataCip68Rft444Schema = z
  .looseObject({
    name: z.string().meta({ description: 'Name of the asset', examples: ['My NFT token'] }),
    image: z
      .string()
      .meta({
        description: 'URI(s) of the associated asset',
        examples: ['ipfs://ipfs/QmfKyJ4tuvHowwKQCbCHj4L5T3fSj8cjs7Aau8V7BWv226'],
      }),
    description: z
      .string()
      .meta({ description: 'Additional description', examples: ['My NFT token description'] })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] })
      .exactOptional(),
    decimals: z
      .number()
      .meta({ description: 'Number of decimals', examples: [8] })
      .exactOptional(),
    files: z
      .array(
        z.looseObject({
          name: z
            .string()
            .meta({ description: 'Name of the file', examples: ['myimage'] })
            .exactOptional(),
          mediaType: z
            .string()
            .meta({ description: 'Mime sub-type of image', examples: ['image/jpeg'] }),
          src: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description: 'URI pointing to a resource of this mime type',
              examples: ['My NFT token description'],
            }),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  })

export type AssetOnchainMetadataCip68Rft444 = z.infer<typeof AssetOnchainMetadataCip68Rft444Schema>

export const OnchainMetadataCip68Rft444Schema = AssetOnchainMetadataCip68Rft444Schema

export type OnchainMetadataCip68Rft444 = z.infer<typeof OnchainMetadataCip68Rft444Schema>

export const BlockContentSchema = z.object({
  time: z.int().meta({ description: 'Block creation time in UNIX time', examples: [1641338934] }),
  height: z
    .int()
    .nullable()
    .meta({ description: 'Block number', examples: [15243593] }),
  hash: z
    .string()
    .meta({
      description: 'Hash of the block',
      examples: ['4ea1ba291e8eef538635a53e59fddba7810d1679631cc3aed7c8e6c4091a516a'],
    }),
  slot: z
    .int()
    .nullable()
    .meta({ description: 'Slot number', examples: [412162133] }),
  epoch: z
    .int()
    .nullable()
    .meta({ description: 'Epoch number', examples: [425] }),
  epoch_slot: z
    .int()
    .nullable()
    .meta({ description: 'Slot within the epoch', examples: [12] }),
  slot_leader: z
    .string()
    .meta({
      description:
        'Bech32 ID of the slot leader or specific block description in case there is no slot leader',
      examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2qnikdy'],
    }),
  size: z.int().meta({ description: 'Block size in Bytes', examples: [3] }),
  tx_count: z.int().meta({ description: 'Number of transactions in the block', examples: [1] }),
  output: z
    .string()
    .nullable()
    .meta({
      description: 'Total output within the block in Lovelaces',
      examples: ['128314491794'],
    }),
  fees: z
    .string()
    .nullable()
    .meta({ description: 'Total fees within the block in Lovelaces', examples: ['592661'] }),
  block_vrf: z
    .string()
    .length(65)
    .nullable()
    .meta({
      description: 'VRF key of the block',
      examples: ['vrf_vk1wf2k6lhujezqcfe00l6zetxpnmh9n6mwhpmhm0dvfh3fxgmdnrfqkms8ty'],
    }),
  op_cert: z
    .string()
    .nullable()
    .meta({
      description: 'The hash of the operational certificate of the block producer',
      examples: ['da905277534faf75dae41732650568af545134ee08a3c0392dbefc8096ae177c'],
    }),
  op_cert_counter: z
    .string()
    .nullable()
    .meta({
      description: 'The value of the counter used to produce the operational certificate',
      examples: ['18'],
    }),
  previous_block: z
    .string()
    .nullable()
    .meta({
      description: 'Hash of the previous block',
      examples: ['43ebccb3ac72c7cebd0d9b755a4b08412c9f5dcb81b8a0ad1e3c197d29d47b05'],
    }),
  next_block: z
    .string()
    .nullable()
    .meta({
      description: 'Hash of the next block',
      examples: ['8367f026cf4b03e116ff8ee5daf149b55ba5a6ec6dec04803b8dc317721d15fa'],
    }),
  confirmations: z.int().meta({ description: 'Number of block confirmations', examples: [4698] }),
})

export type BlockContent = z.infer<typeof BlockContentSchema>

export const BlockContentTxsSchema = z
  .array(z.string().meta({ description: 'Hash of the transaction' }))
  .meta({
    examples: [
      [
        '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
        '4eef6bb7755d8afbeac526b799f3e32a624691d166657e9d862aaeb66682c036',
        '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
        'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
      ],
    ],
  })

export type BlockContentTxs = z.infer<typeof BlockContentTxsSchema>

export const BlockContentTxsCborSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the transaction' }),
      cbor: z.string().meta({ description: 'CBOR representation of the transaction data' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          tx_hash: '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
          cbor: 'a10081825820cccfe2be401c85342497f6e1e4a241629790b0fb7f2af5f18441779d11f25b1f5840c38a93d63faac9335ecc2f24ead7ca2d46a6637f354ee707bb06eb8192af2fa6a676fb72f8772cd1c42b491ec6dfc798c76b61c55dc4eecab362e71ffab26305',
        },
        {
          tx_hash: '4eef6bb7755d8afbeac526b799f3e32a624691d166657e9d862aaeb66682c036',
          cbor: 'bb06eb8192af2fa6a676fb72f8772cd1c42b491ec6dfc798c76b61c55dc4eecab362e71ffab26305',
        },
      ],
    ],
  })

export type BlockContentTxsCbor = z.infer<typeof BlockContentTxsCborSchema>

export const BlockContentArraySchema = z.array(BlockContentSchema)

export type BlockContentArray = z.infer<typeof BlockContentArraySchema>

export const BlockContentAddressesSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Address that was affected in the specified block' }),
      transactions: z
        .array(z.object({ tx_hash: z.string() }))
        .meta({
          description:
            'List of transactions containing the address either in their inputs or outputs. Sorted by transaction index within a block, ascending.',
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type BlockContentAddresses = z.infer<typeof BlockContentAddressesSchema>

export const GenesisContentSchema = z.object({
  active_slots_coefficient: z
    .number()
    .meta({
      description: 'The proportion of slots in which blocks should be issued',
      examples: [0.05],
    }),
  update_quorum: z
    .int()
    .meta({
      description: 'Determines the quorum needed for votes on the protocol parameter updates',
      examples: [5],
    }),
  max_lovelace_supply: z
    .string()
    .meta({
      description: 'The total number of lovelace in the system',
      examples: ['45000000000000000'],
    }),
  network_magic: z.int().meta({ description: 'Network identifier', examples: [764824073] }),
  epoch_length: z.int().meta({ description: 'Number of slots in an epoch', examples: [432000] }),
  system_start: z
    .int()
    .meta({ description: 'Time of slot 0 in UNIX time', examples: [1506203091] }),
  slots_per_kes_period: z
    .int()
    .meta({ description: 'Number of slots in an KES period', examples: [129600] }),
  slot_length: z.int().meta({ description: 'Duration of one slot in seconds', examples: [1] }),
  max_kes_evolutions: z
    .int()
    .meta({
      description:
        'The maximum number of time a KES key can be evolved before a pool operator must create a new operational certificate',
      examples: [62],
    }),
  security_param: z.int().meta({ description: 'Security parameter k', examples: [2160] }),
})

export type GenesisContent = z.infer<typeof GenesisContentSchema>

export const CommitteeSchema = z
  .object({
    gov_action_id: z
      .string()
      .nullable()
      .meta({
        description:
          'CIP-129 Governance Action Identifier of the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
      }),
    proposal_tx_hash: z
      .string()
      .nullable()
      .meta({
        description:
          'Hash of the transaction containing the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
      }),
    proposal_index: z
      .int()
      .nullable()
      .meta({
        description:
          'Index of the proposal within its transaction. `null` for the Conway-genesis committee.',
      }),
    is_dissolved: z
      .boolean()
      .meta({
        description:
          'True iff an enacted `NoConfidence` governance action has dissolved this committee.',
      }),
    quorum: z
      .object({ numerator: z.int(), denominator: z.int() })
      .meta({ description: 'Voting threshold of the committee.' }),
    members: z
      .array(
        z.object({
          cc_cold_id: z
            .string()
            .meta({ description: 'CIP-129 bech32 encoded cold credential (`cc_cold1...`).' }),
          cc_cold_hex: z
            .string()
            .meta({ description: 'Hex of the raw 28-byte cold key/script hash.' }),
          cc_cold_has_script: z.boolean(),
          cc_hot_id: z
            .string()
            .nullable()
            .meta({
              description:
                'CIP-129 bech32 encoded current hot credential (`cc_hot1...`). `null` unless `status` is `authorized`.',
            }),
          cc_hot_hex: z.string().nullable(),
          cc_hot_has_script: z.boolean().nullable(),
          status: z
            .enum(['authorized', 'not_authorized', 'resigned'])
            .meta({
              description:
                "`authorized` — member has a currently active hot key. `not_authorized` — member has never authorized a hot key. `resigned` — member's most recent on-chain event is a resignation certificate.",
            }),
          expiration_epoch: z
            .int()
            .meta({ description: "Epoch at which this member's term expires." }),
        }),
      )
      .meta({ description: 'Members of the committee.' }),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Committee = z.infer<typeof CommitteeSchema>

export const CommitteeVotesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the vote transaction.' }),
      voter_hot_id: z
        .string()
        .meta({
          description:
            'CIP-129 bech32 encoded hot credential of the committee member that cast this vote (`cc_hot1...`).',
        }),
      proposal_id: z
        .string()
        .meta({
          description: 'CIP-129 Governance Action Identifier of the proposal being voted on.',
        }),
      proposal_tx_hash: z.string().meta({ description: 'Hash of the proposal transaction.' }),
      proposal_index: z
        .int()
        .meta({ description: 'Index of the proposal within its transaction.' }),
      governance_type: z
        .enum([
          'hard_fork_initiation',
          'new_committee',
          'new_constitution',
          'info_action',
          'no_confidence',
          'parameter_change',
          'treasury_withdrawals',
        ])
        .meta({ description: 'Type of the governance action being voted on.' }),
      vote: z
        .enum(['yes', 'no', 'abstain'])
        .meta({ description: 'The Vote. Can be one of yes, no, abstain.' }),
      metadata_url: z
        .string()
        .nullable()
        .meta({
          description:
            'Voting anchor URL — pointer to the off-chain rationale published by the voter.',
        }),
      metadata_hash: z
        .string()
        .nullable()
        .meta({ description: 'Hex hash of the off-chain anchor document.' }),
      block_height: z.int().meta({ description: 'Block height of the vote transaction.' }),
      block_time: z
        .int()
        .meta({ description: 'Block creation time in UNIX time of the vote transaction.' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type CommitteeVotes = z.infer<typeof CommitteeVotesSchema>

export const DrepsSchema = z
  .array(
    z.object({
      drep_id: z.string().meta({ description: 'The Bech32 encoded DRep address' }),
      hex: z.string().meta({ description: 'The raw bytes of the DRep' }),
      amount: z
        .string()
        .meta({ description: 'The total amount of voting power this DRep is delegated.' }),
      has_script: z
        .boolean()
        .meta({ description: "Flag indicating whether this DRep's credential is a script hash" }),
      retired: z
        .boolean()
        .meta({
          description:
            'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
        }),
      expired: z
        .boolean()
        .meta({
          description:
            'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
        }),
      last_active_epoch: z
        .int()
        .nullable()
        .meta({
          description:
            'Epoch of the most recent action - registration, update, deregistration or voting',
        }),
      metadata: z
        .object({
          url: z
            .string()
            .meta({
              description: 'URL to the drep metadata',
              examples: ['https://stakenuts.com/drep.json'],
            }),
          hash: z
            .string()
            .meta({
              description: 'Hash of the metadata file',
              examples: ['69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c'],
            }),
          json_metadata: z
            .union([
              z.string(),
              z.any(),
              z.array(z.any()),
              z.int(),
              z.number(),
              z.boolean(),
              z.null(),
            ])
            .meta({ description: 'Content of the JSON metadata (validated CIP-119)' }),
          bytes: z.string().nullable().meta({ description: 'Content of the metadata (raw)' }),
          error: z
            .object({
              code: z
                .enum([
                  'HASH_MISMATCH',
                  'CONNECTION_ERROR',
                  'HTTP_RESPONSE_ERROR',
                  'DECODE_ERROR',
                  'SIZE_EXCEEDED',
                  'UNKNOWN_ERROR',
                ])
                .meta({ description: 'Stable machine-readable error code.' }),
              message: z.string().meta({ description: 'Human-readable description of the error.' }),
            })
            .meta({ description: 'Present when metadata could not be fetched or validated.' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            "Off-chain metadata associated with the DRep's latest registration.\n`null` when the DRep has no registration anchor (e.g. special DReps such as\n`drep_always_abstain` / `drep_always_no_confidence`). When an anchor exists but\nthe off-chain content could not be fetched or validated, `error` is populated and\n`json_metadata` / `bytes` are `null`.\n",
        }),
    }),
  )
  .meta({
    examples: [
      [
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
                CIP100:
                  'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0100/README.md#',
                CIP119:
                  'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0119/README.md#',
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
    ],
  })

export type Dreps = z.infer<typeof DrepsSchema>

export const DrepSchema = z
  .object({
    drep_id: z.string().meta({ description: 'Bech32 encoded DRep address' }),
    hex: z.string().meta({ description: 'The raw bytes of the DRep' }),
    amount: z
      .string()
      .meta({ description: 'The total amount of voting power this DRep is delegated.' }),
    active: z.boolean().meta({ description: 'Registration state of the DRep', deprecated: true }),
    active_epoch: z
      .int()
      .nullable()
      .meta({ description: 'Epoch of the most recent registration', deprecated: true }),
    has_script: z
      .boolean()
      .meta({ description: "Flag indicating whether this DRep's credential is a script hash" }),
    retired: z
      .boolean()
      .meta({
        description:
          'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
      }),
    expired: z
      .boolean()
      .meta({
        description:
          'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
      }),
    last_active_epoch: z
      .int()
      .nullable()
      .meta({
        description:
          'Epoch of the most recent action - registration, update, deregistration or voting',
      }),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Drep = z.infer<typeof DrepSchema>

export const DrepDelegatorsSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Bech32 encoded stake addresses' }),
      amount: z.string().meta({ description: 'Currently delegated amount' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type DrepDelegators = z.infer<typeof DrepDelegatorsSchema>

export const DrepMetadataSchema = z
  .object({
    drep_id: z.string().meta({ description: 'Bech32 encoded addresses' }),
    hex: z.string().meta({ description: 'The raw bytes of the DRep' }),
    url: z
      .string()
      .meta({
        description: 'URL to the drep metadata',
        examples: ['https://stakenuts.com/drep.json'],
      }),
    hash: z
      .string()
      .meta({
        description: 'Hash of the metadata file',
        examples: ['69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"'],
      }),
    json_metadata: z
      .union([z.string(), z.any(), z.array(z.any()), z.int(), z.number(), z.boolean(), z.null()])
      .meta({ description: 'Content of the JSON metadata (validated CIP-119)' }),
    bytes: z.string().nullable().meta({ description: 'Content of the metadata (raw)' }),
    error: z
      .object({
        code: z
          .enum([
            'HASH_MISMATCH',
            'CONNECTION_ERROR',
            'HTTP_RESPONSE_ERROR',
            'DECODE_ERROR',
            'SIZE_EXCEEDED',
            'UNKNOWN_ERROR',
          ])
          .meta({ description: 'Stable machine-readable error code.' }),
        message: z.string().meta({ description: 'Human-readable description of the error.' }),
      })
      .meta({ description: 'Present when metadata could not be fetched or validated.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DrepMetadata = z.infer<typeof DrepMetadataSchema>

export const DrepUpdatesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Transaction ID' }),
      cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the update transaction.' }),
      action: z
        .enum(['registered', 'deregistered', 'updated'])
        .meta({ description: 'Action in the certificate' }),
      deposit: z
        .string()
        .nullable()
        .meta({
          description:
            'Deposit in Lovelaces paid at this registration. `null` on `deregistered` and `updated` rows.',
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type DrepUpdates = z.infer<typeof DrepUpdatesSchema>

export const DrepVotesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the vote transaction.' }),
      cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the vote transaction.' }),
      proposal_id: z
        .string()
        .meta({
          description: 'Governance Action Identifier (CIP-0129) of the proposal being voted on.',
        }),
      proposal_tx_hash: z.string().meta({ description: 'Hash of the proposal transaction.' }),
      proposal_cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the proposal transaction.' }),
      vote: z
        .enum(['yes', 'no', 'abstain'])
        .meta({ description: 'The Vote. Can be one of yes, no, abstain.' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type DrepVotes = z.infer<typeof DrepVotesSchema>

export const ProposalsSchema = z
  .array(
    z.object({
      id: z.string().meta({ description: 'Governance Action Identifier (CIP-0129)' }),
      tx_hash: z.string().meta({ description: 'Hash of the proposal transaction.' }),
      cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the proposal transaction.' }),
      governance_type: z
        .enum([
          'hard_fork_initiation',
          'new_committee',
          'new_constitution',
          'info_action',
          'no_confidence',
          'parameter_change',
          'treasury_withdrawals',
        ])
        .meta({ description: 'Type of proposal.' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type Proposals = z.infer<typeof ProposalsSchema>

export const ProposalSchema = z
  .object({
    id: z.string().meta({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: z.string().meta({ description: 'Hash of the proposal transaction.' }),
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the proposal transaction.' }),
    governance_type: z
      .enum([
        'hard_fork_initiation',
        'new_committee',
        'new_constitution',
        'info_action',
        'no_confidence',
        'parameter_change',
        'treasury_withdrawals',
      ])
      .meta({ description: 'Type of proposal.' }),
    governance_description: z
      .any()
      .nullable()
      .meta({
        description:
          'An object describing the content of this GovActionProposal in a readable way.',
      }),
    deposit: z.string().meta({ description: 'The deposit amount paid for this proposal.' }),
    return_address: z
      .string()
      .meta({
        description:
          'Bech32 stake address of the reward address to receive the deposit when it is repaid.',
      }),
    ratified_epoch: z
      .int()
      .nullable()
      .meta({
        description:
          'The epoch at which the proposal was ratified. Null if the proposal has not been ratified.',
      }),
    enacted_epoch: z
      .int()
      .nullable()
      .meta({
        description:
          'The epoch at which the proposal was enacted. Null if the proposal has not been enacted.',
      }),
    dropped_epoch: z
      .int()
      .nullable()
      .meta({
        description:
          'The epoch at which the proposal was dropped. A proposal is dropped if it expires or if any of its dependencies expire.',
      }),
    expired_epoch: z
      .int()
      .nullable()
      .meta({
        description:
          'The epoch at which the proposal expired. Null if the proposal has not expired.',
      }),
    expiration: z
      .int()
      .meta({ description: 'The epoch at which this governance action will expire.' }),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Proposal = z.infer<typeof ProposalSchema>

export const ProposalParametersSchema = z.object({
  id: z.string().meta({ description: 'Governance Action Identifier (CIP-0129)' }),
  tx_hash: z
    .string()
    .meta({ description: 'Off-chain metadata of a proposal with a specific transaction hash' }),
  cert_index: z
    .int()
    .meta({
      description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
    }),
  parameters: z.object({
    epoch: z
      .int()
      .nullable()
      .meta({ description: 'Epoch number', examples: [225] })
      .exactOptional(),
    min_fee_a: z
      .int()
      .nullable()
      .meta({
        description: 'The linear factor for the minimum fee calculation for given epoch',
        examples: [44],
      }),
    min_fee_b: z
      .int()
      .nullable()
      .meta({
        description: 'The constant factor for the minimum fee calculation',
        examples: [155381],
      }),
    max_block_size: z
      .int()
      .nullable()
      .meta({ description: 'Maximum block body size in Bytes', examples: [65536] }),
    max_tx_size: z
      .int()
      .nullable()
      .meta({ description: 'Maximum transaction size', examples: [16384] }),
    max_block_header_size: z
      .int()
      .nullable()
      .meta({ description: 'Maximum block header size', examples: [1100] }),
    key_deposit: z
      .string()
      .nullable()
      .meta({
        description: 'The amount of a key registration deposit in Lovelaces',
        examples: ['2000000'],
      }),
    pool_deposit: z
      .string()
      .nullable()
      .meta({
        description: 'The amount of a pool registration deposit in Lovelaces',
        examples: ['500000000'],
      }),
    e_max: z
      .int()
      .nullable()
      .meta({ description: 'Epoch bound on pool retirement', examples: [18] }),
    n_opt: z
      .int()
      .nullable()
      .meta({ description: 'Desired number of pools', examples: [150] }),
    a0: z
      .number()
      .nullable()
      .meta({ description: 'Pool pledge influence', examples: [0.3] }),
    rho: z
      .number()
      .nullable()
      .meta({ description: 'Monetary expansion', examples: [0.003] }),
    tau: z
      .number()
      .nullable()
      .meta({ description: 'Treasury expansion', examples: [0.2] }),
    decentralisation_param: z
      .number()
      .nullable()
      .meta({ description: 'Percentage of blocks produced by federated nodes', examples: [0.5] }),
    extra_entropy: z
      .string()
      .nullable()
      .meta({ description: 'Seed for extra entropy', examples: [null] }),
    protocol_major_ver: z
      .int()
      .nullable()
      .meta({ description: 'Accepted protocol major version', examples: [2] }),
    protocol_minor_ver: z
      .int()
      .nullable()
      .meta({ description: 'Accepted protocol minor version', examples: [0] }),
    min_utxo: z
      .string()
      .nullable()
      .meta({ description: 'Minimum UTXO value', examples: ['1000000'] }),
    min_pool_cost: z
      .string()
      .nullable()
      .meta({ description: 'Minimum stake cost forced on the pool', examples: ['340000000'] }),
    cost_models: z
      .any()
      .nullable()
      .meta({
        description: 'Cost models parameters for Plutus Core scripts in raw list form',
        examples: [{ PlutusV1: [197209, 0], PlutusV2: [197209, 0] }],
      }),
    price_mem: z
      .number()
      .nullable()
      .meta({ description: 'The per word cost of script memory usage', examples: [0.0577] }),
    price_step: z
      .number()
      .nullable()
      .meta({ description: 'The cost of script execution step usage', examples: [0.0000721] }),
    max_tx_ex_mem: z
      .string()
      .nullable()
      .meta({
        description:
          'The maximum number of execution memory allowed to be used in a single transaction',
        examples: ['10000000'],
      }),
    max_tx_ex_steps: z
      .string()
      .nullable()
      .meta({
        description:
          'The maximum number of execution steps allowed to be used in a single transaction',
        examples: ['10000000000'],
      }),
    max_block_ex_mem: z
      .string()
      .nullable()
      .meta({
        description: 'The maximum number of execution memory allowed to be used in a single block',
        examples: ['50000000'],
      }),
    max_block_ex_steps: z
      .string()
      .nullable()
      .meta({
        description: 'The maximum number of execution steps allowed to be used in a single block',
        examples: ['40000000000'],
      }),
    max_val_size: z
      .string()
      .nullable()
      .meta({ description: 'The maximum Val size', examples: ['5000'] }),
    collateral_percent: z
      .int()
      .nullable()
      .meta({
        description:
          'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
        examples: [150],
      }),
    max_collateral_inputs: z
      .int()
      .nullable()
      .meta({
        description: 'The maximum number of collateral inputs allowed in a transaction',
        examples: [3],
      }),
    coins_per_utxo_size: z
      .string()
      .nullable()
      .meta({
        description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
        examples: ['34482'],
      }),
    coins_per_utxo_word: z
      .string()
      .nullable()
      .meta({
        description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
        examples: ['34482'],
        deprecated: true,
      }),
    pvt_motion_no_confidence: z
      .number()
      .nullable()
      .meta({
        description: 'Pool Voting threshold for motion of no-confidence. New in 13.2-Conway.',
      }),
    pvt_committee_normal: z
      .number()
      .nullable()
      .meta({
        description:
          'Pool Voting threshold for new committee/threshold (normal state). New in 13.2-Conway.',
      }),
    pvt_committee_no_confidence: z
      .number()
      .nullable()
      .meta({
        description:
          'Pool Voting threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
      }),
    pvt_hard_fork_initiation: z
      .number()
      .nullable()
      .meta({ description: 'Pool Voting threshold for hard-fork initiation. New in 13.2-Conway.' }),
    dvt_motion_no_confidence: z
      .number()
      .nullable()
      .meta({
        description: 'DRep Vote threshold for motion of no-confidence. New in 13.2-Conway.',
      }),
    dvt_committee_normal: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for new committee/threshold (normal state). New in 13.2-Conway.',
      }),
    dvt_committee_no_confidence: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
      }),
    dvt_update_to_constitution: z
      .number()
      .nullable()
      .meta({
        description: 'DRep Vote threshold for update to the Constitution. New in 13.2-Conway.',
      }),
    dvt_hard_fork_initiation: z
      .number()
      .nullable()
      .meta({ description: 'DRep Vote threshold for hard-fork initiation. New in 13.2-Conway.' }),
    dvt_p_p_network_group: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for protocol parameter changes, network group. New in 13.2-Conway.',
      }),
    dvt_p_p_economic_group: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for protocol parameter changes, economic group. New in 13.2-Conway.',
      }),
    dvt_p_p_technical_group: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for protocol parameter changes, technical group. New in 13.2-Conway.',
      }),
    dvt_p_p_gov_group: z
      .number()
      .nullable()
      .meta({
        description:
          'DRep Vote threshold for protocol parameter changes, governance group. New in 13.2-Conway.',
      }),
    dvt_treasury_withdrawal: z
      .number()
      .nullable()
      .meta({ description: 'DRep Vote threshold for treasury withdrawal. New in 13.2-Conway.' }),
    committee_min_size: z
      .string()
      .nullable()
      .meta({ description: 'Minimal constitutional committee size. New in 13.2-Conway.' }),
    committee_max_term_length: z
      .string()
      .nullable()
      .meta({ description: 'Constitutional committee term limits. New in 13.2-Conway.' }),
    gov_action_lifetime: z
      .string()
      .nullable()
      .meta({ description: 'Governance action expiration. New in 13.2-Conway.' }),
    gov_action_deposit: z
      .string()
      .nullable()
      .meta({ description: 'Governance action deposit. New in 13.2-Conway.' }),
    drep_deposit: z
      .string()
      .nullable()
      .meta({ description: 'DRep deposit amount. New in 13.2-Conway.' }),
    drep_activity: z
      .string()
      .nullable()
      .meta({ description: 'DRep activity period. New in 13.2-Conway.' }),
    pvtpp_security_group: z
      .number()
      .nullable()
      .meta({
        description:
          'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
        deprecated: true,
      }),
    pvt_p_p_security_group: z
      .number()
      .nullable()
      .meta({
        description: 'Pool Voting threshold for security-relevant protocol parameters changes.',
      }),
    min_fee_ref_script_cost_per_byte: z.number().nullable(),
  }),
})

export type ProposalParameters = z.infer<typeof ProposalParametersSchema>

export const ProposalWithdrawalsSchema = z
  .array(
    z.object({
      stake_address: z
        .string()
        .meta({
          description: 'Bech32 stake address',
          examples: ['stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7'],
        }),
      amount: z.string().meta({ description: 'Withdrawal amount in Lovelaces' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          stake_address: 'stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7',
          amount: '454541212442',
        },
        {
          stake_address: 'stake1xx2g2c9dx2nhhehyrezyxpkstoppcqmu9hk63qgfkccw5rqttygt2',
          amount: '97846969',
        },
      ],
    ],
  })

export type ProposalWithdrawals = z.infer<typeof ProposalWithdrawalsSchema>

export const ProposalVotesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the voting transaction.' }),
      cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the voting transaction.' }),
      voter_role: z
        .enum(['constitutional_committee', 'drep', 'spo'])
        .meta({
          description: 'The role of the voter. Can be one of constitutional_committee, drep, spo.',
        }),
      voter: z
        .string()
        .meta({
          description:
            'The actual voter. CIP-129 Bech32 identifier: `drep1...`, `pool1...` or `cc_hot1...`.',
        }),
      vote: z
        .enum(['yes', 'no', 'abstain'])
        .meta({ description: 'The Vote. Can be one of yes, no, abstain.' }),
      counted: z
        .boolean()
        .meta({
          description:
            "Whether the vote counts toward the proposal's tally. Only the voter's latest vote counts, and a DRep vote stops counting if the DRep deregisters while the proposal is still live.",
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type ProposalVotes = z.infer<typeof ProposalVotesSchema>

export const ProposalMetadataSchema = z
  .object({
    id: z.string().meta({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: z
      .string()
      .meta({ description: 'Off-chain metadata of a proposal with a specific transaction hash' }),
    cert_index: z
      .int()
      .meta({
        description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
      }),
    url: z
      .string()
      .meta({
        description: 'URL to the proposal metadata',
        examples: ['https://abc.xyz/gov.json'],
      }),
    hash: z
      .string()
      .meta({
        description: 'Hash of the metadata file',
        examples: ['69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"'],
      }),
    json_metadata: z
      .union([z.string(), z.any(), z.array(z.any()), z.int(), z.number(), z.boolean(), z.null()])
      .meta({ description: 'Content of the JSON metadata (validated CIP-108)' }),
    bytes: z.string().meta({ description: 'Content of the metadata (raw)' }),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ProposalMetadata = z.infer<typeof ProposalMetadataSchema>

export const ProposalMetadataV2Schema = z
  .object({
    id: z.string().meta({ description: 'Governance Action Identifier (CIP-0129)' }),
    tx_hash: z
      .string()
      .meta({ description: 'Off-chain metadata of a proposal with a specific transaction hash' }),
    cert_index: z
      .int()
      .meta({
        description: 'Off-chain metadata of a proposal with a specific transaction cert_index',
      }),
    url: z
      .string()
      .meta({
        description: 'URL to the proposal metadata',
        examples: ['https://abc.xyz/gov.json'],
      }),
    hash: z
      .string()
      .meta({
        description: 'Hash of the metadata file',
        examples: ['69c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c"'],
      }),
    json_metadata: z
      .union([z.string(), z.any(), z.array(z.any()), z.int(), z.number(), z.boolean(), z.null()])
      .meta({ description: 'Content of the JSON metadata (validated CIP-108)' }),
    bytes: z.string().nullable().meta({ description: 'Content of the metadata (raw)' }),
    error: z
      .object({
        code: z
          .enum([
            'HASH_MISMATCH',
            'CONNECTION_ERROR',
            'HTTP_RESPONSE_ERROR',
            'DECODE_ERROR',
            'SIZE_EXCEEDED',
            'UNKNOWN_ERROR',
          ])
          .meta({ description: 'Stable machine-readable error code.' }),
        message: z.string().meta({ description: 'Human-readable description of the error.' }),
      })
      .meta({ description: 'Present when metadata could not be fetched or validated.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ProposalMetadataV2 = z.infer<typeof ProposalMetadataV2Schema>

export const EpochContentSchema = z.object({
  epoch: z.int().meta({ description: 'Epoch number', examples: [225] }),
  start_time: z
    .int()
    .meta({ description: 'Unix time of the start of the epoch', examples: [1603403091] }),
  end_time: z
    .int()
    .meta({ description: 'Unix time of the end of the epoch', examples: [1603835086] }),
  first_block_time: z
    .int()
    .meta({ description: 'Unix time of the first block of the epoch', examples: [1603403092] }),
  last_block_time: z
    .int()
    .meta({ description: 'Unix time of the last block of the epoch', examples: [1603835084] }),
  block_count: z
    .int()
    .meta({ description: 'Number of blocks within the epoch', examples: [21298] }),
  tx_count: z
    .int()
    .meta({ description: 'Number of transactions within the epoch', examples: [17856] }),
  output: z
    .string()
    .meta({
      description: 'Sum of all the transactions within the epoch in Lovelaces',
      examples: ['7849943934049314'],
    }),
  fees: z
    .string()
    .meta({
      description: 'Sum of all the fees within the epoch in Lovelaces',
      examples: ['4203312194'],
    }),
  active_stake: z
    .string()
    .nullable()
    .meta({
      description: 'Sum of all the active stakes within the epoch in Lovelaces',
      examples: ['784953934049314'],
    }),
})

export type EpochContent = z.infer<typeof EpochContentSchema>

export const EpochParamContentSchema = z.object({
  epoch: z.int().meta({ description: 'Epoch number', examples: [225] }),
  min_fee_a: z
    .int()
    .meta({
      description: 'The linear factor for the minimum fee calculation for given epoch',
      examples: [44],
    }),
  min_fee_b: z
    .int()
    .meta({
      description: 'The constant factor for the minimum fee calculation',
      examples: [155381],
    }),
  max_block_size: z
    .int()
    .meta({ description: 'Maximum block body size in Bytes', examples: [65536] }),
  max_tx_size: z.int().meta({ description: 'Maximum transaction size', examples: [16384] }),
  max_block_header_size: z
    .int()
    .meta({ description: 'Maximum block header size', examples: [1100] }),
  key_deposit: z
    .string()
    .meta({
      description: 'The amount of a key registration deposit in Lovelaces',
      examples: ['2000000'],
    }),
  pool_deposit: z
    .string()
    .meta({
      description: 'The amount of a pool registration deposit in Lovelaces',
      examples: ['500000000'],
    }),
  e_max: z.int().meta({ description: 'Epoch bound on pool retirement', examples: [18] }),
  n_opt: z.int().meta({ description: 'Desired number of pools', examples: [150] }),
  a0: z.number().meta({ description: 'Pool pledge influence', examples: [0.3] }),
  rho: z.number().meta({ description: 'Monetary expansion', examples: [0.003] }),
  tau: z.number().meta({ description: 'Treasury expansion', examples: [0.2] }),
  decentralisation_param: z
    .number()
    .meta({ description: 'Percentage of blocks produced by federated nodes', examples: [0.5] }),
  extra_entropy: z
    .string()
    .nullable()
    .meta({ description: 'Seed for extra entropy', examples: [null] }),
  protocol_major_ver: z
    .int()
    .meta({ description: 'Accepted protocol major version', examples: [2] }),
  protocol_minor_ver: z
    .int()
    .meta({ description: 'Accepted protocol minor version', examples: [0] }),
  min_utxo: z
    .string()
    .meta({
      description: 'Minimum UTXO value. Use `coins_per_utxo_size` for Alonzo and later eras',
      examples: ['1000000'],
      deprecated: true,
    }),
  min_pool_cost: z
    .string()
    .meta({ description: 'Minimum stake cost forced on the pool', examples: ['340000000'] }),
  nonce: z
    .string()
    .meta({
      description: 'Epoch number only used once',
      examples: ['1a3be38bcbb7911969283716ad7aa550250226b76a61fc51cc9a9a35d9276d81'],
    }),
  cost_models: z
    .any()
    .nullable()
    .meta({
      description:
        'Cost models parameters for Plutus Core scripts. Deprecated, use `cost_models_raw` instead.',
      examples: [
        {
          PlutusV1: {
            'addInteger-cpu-arguments-intercept': 197209,
            'addInteger-cpu-arguments-slope': 0,
          },
          PlutusV2: {
            'addInteger-cpu-arguments-intercept': 197209,
            'addInteger-cpu-arguments-slope': 0,
          },
        },
      ],
      deprecated: true,
    }),
  cost_models_raw: z
    .any()
    .nullable()
    .meta({
      description: 'Cost models parameters for Plutus Core scripts in raw list form',
      examples: [
        {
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
      ],
    })
    .exactOptional(),
  price_mem: z
    .number()
    .nullable()
    .meta({ description: 'The per word cost of script memory usage', examples: [0.0577] }),
  price_step: z
    .number()
    .nullable()
    .meta({ description: 'The cost of script execution step usage', examples: [0.0000721] }),
  max_tx_ex_mem: z
    .string()
    .nullable()
    .meta({
      description:
        'The maximum number of execution memory allowed to be used in a single transaction',
      examples: ['10000000'],
    }),
  max_tx_ex_steps: z
    .string()
    .nullable()
    .meta({
      description:
        'The maximum number of execution steps allowed to be used in a single transaction',
      examples: ['10000000000'],
    }),
  max_block_ex_mem: z
    .string()
    .nullable()
    .meta({
      description: 'The maximum number of execution memory allowed to be used in a single block',
      examples: ['50000000'],
    }),
  max_block_ex_steps: z
    .string()
    .nullable()
    .meta({
      description: 'The maximum number of execution steps allowed to be used in a single block',
      examples: ['40000000000'],
    }),
  max_val_size: z
    .string()
    .nullable()
    .meta({ description: 'The maximum Val size', examples: ['5000'] }),
  collateral_percent: z
    .int()
    .nullable()
    .meta({
      description:
        'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
      examples: [150],
    }),
  max_collateral_inputs: z
    .int()
    .nullable()
    .meta({
      description: 'The maximum number of collateral inputs allowed in a transaction',
      examples: [3],
    }),
  coins_per_utxo_size: z
    .string()
    .nullable()
    .meta({
      description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
      examples: ['34482'],
    }),
  coins_per_utxo_word: z
    .string()
    .nullable()
    .meta({
      description: 'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
      examples: ['34482'],
      deprecated: true,
    }),
  pvt_motion_no_confidence: z
    .number()
    .nullable()
    .meta({ description: 'Pool Voting threshold for motion of no-confidence.' }),
  pvt_committee_normal: z
    .number()
    .nullable()
    .meta({ description: 'Pool Voting threshold for new committee/threshold (normal state).' }),
  pvt_committee_no_confidence: z
    .number()
    .nullable()
    .meta({
      description: 'Pool Voting threshold for new committee/threshold (state of no-confidence).',
    }),
  pvt_hard_fork_initiation: z
    .number()
    .nullable()
    .meta({ description: 'Pool Voting threshold for hard-fork initiation.' }),
  dvt_motion_no_confidence: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for motion of no-confidence.' }),
  dvt_committee_normal: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for new committee/threshold (normal state).' }),
  dvt_committee_no_confidence: z
    .number()
    .nullable()
    .meta({
      description: 'DRep Vote threshold for new committee/threshold (state of no-confidence).',
    }),
  dvt_update_to_constitution: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for update to the Constitution.' }),
  dvt_hard_fork_initiation: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for hard-fork initiation.' }),
  dvt_p_p_network_group: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for protocol parameter changes, network group.' }),
  dvt_p_p_economic_group: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for protocol parameter changes, economic group.' }),
  dvt_p_p_technical_group: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for protocol parameter changes, technical group.' }),
  dvt_p_p_gov_group: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for protocol parameter changes, governance group.' }),
  dvt_treasury_withdrawal: z
    .number()
    .nullable()
    .meta({ description: 'DRep Vote threshold for treasury withdrawal.' }),
  committee_min_size: z
    .string()
    .nullable()
    .meta({ description: 'Minimal constitutional committee size.' }),
  committee_max_term_length: z
    .string()
    .nullable()
    .meta({ description: 'Constitutional committee term limits.' }),
  gov_action_lifetime: z.string().nullable().meta({ description: 'Governance action expiration.' }),
  gov_action_deposit: z.string().nullable().meta({ description: 'Governance action deposit.' }),
  drep_deposit: z.string().nullable().meta({ description: 'DRep deposit amount.' }),
  drep_activity: z.string().nullable().meta({ description: 'DRep activity period.' }),
  pvtpp_security_group: z
    .number()
    .nullable()
    .meta({
      description:
        'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
      deprecated: true,
    }),
  pvt_p_p_security_group: z
    .number()
    .nullable()
    .meta({
      description: 'Pool Voting threshold for security-relevant protocol parameters changes.',
    }),
  min_fee_ref_script_cost_per_byte: z.number().nullable(),
})

export type EpochParamContent = z.infer<typeof EpochParamContentSchema>

export const EpochContentArraySchema = z.array(EpochContentSchema)

export type EpochContentArray = z.infer<typeof EpochContentArraySchema>

export const EpochStakeContentSchema = z.array(
  z.object({
    stake_address: z
      .string()
      .meta({
        description: 'Stake address',
        examples: ['stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk'],
      }),
    pool_id: z
      .string()
      .meta({
        description: 'Bech32 prefix of the pool delegated to',
        examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
      }),
    amount: z
      .string()
      .meta({
        description: 'Amount of active delegated stake in Lovelaces',
        examples: ['4440295078'],
      }),
  }),
)

export type EpochStakeContent = z.infer<typeof EpochStakeContentSchema>

export const EpochStakePoolContentSchema = z.array(
  z.object({
    stake_address: z
      .string()
      .meta({
        description: 'Stake address',
        examples: ['stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk'],
      }),
    amount: z
      .string()
      .meta({
        description: 'Amount of active delegated stake in Lovelaces',
        examples: ['4440295078'],
      }),
  }),
)

export type EpochStakePoolContent = z.infer<typeof EpochStakePoolContentSchema>

export const EpochBlockContentSchema = z
  .array(z.string().meta({ description: 'Hash of the block' }))
  .meta({
    examples: [
      [
        'd0fa315687e99ccdc96b14cc2ea74a767405d64427b648c470731a9b69e4606e',
        '38bc6efb92a830a0ed22a64f979d120d26483fd3c811f6622a8c62175f530878',
        'f3258fcd8b975c061b4fcdcfcbb438807134d6961ec278c200151274893b6b7d',
      ],
    ],
  })

export type EpochBlockContent = z.infer<typeof EpochBlockContentSchema>

export const TxContentSchema = z.object({
  hash: z
    .string()
    .meta({
      description: 'Transaction hash',
      examples: ['1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477'],
    }),
  block: z
    .string()
    .meta({
      description: 'Block hash',
      examples: ['356b7d7dbb696ccd12775c016941057a9dc70898d87a63fc752271bb46856940'],
    }),
  block_height: z.int().meta({ description: 'Block number', examples: [123456] }),
  block_time: z
    .int()
    .meta({ description: 'Block creation time in UNIX time', examples: [1635505891] }),
  slot: z.int().meta({ description: 'Slot number', examples: [42000000] }),
  index: z.int().meta({ description: 'Transaction index within the block', examples: [1] }),
  output_amount: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({ description: 'The sum of all the UTXO per asset' }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  fees: z
    .string()
    .meta({ description: 'Fees of the transaction in Lovelaces', examples: ['182485'] }),
  deposit: z
    .string()
    .meta({ description: 'Deposit within the transaction in Lovelaces', examples: ['0'] }),
  size: z.int().meta({ description: 'Size of the transaction in Bytes', examples: [433] }),
  invalid_before: z
    .string()
    .nullable()
    .meta({
      description: 'Left (included) endpoint of the timelock validity intervals',
      examples: [null],
    }),
  invalid_hereafter: z
    .string()
    .nullable()
    .meta({
      description: 'Right (excluded) endpoint of the timelock validity intervals',
      examples: ['13885913'],
    }),
  utxo_count: z.int().meta({ description: 'Count of UTXOs within the transaction', examples: [4] }),
  withdrawal_count: z
    .int()
    .meta({ description: 'Count of the withdrawals within the transaction', examples: [0] }),
  mir_cert_count: z
    .int()
    .meta({ description: 'Count of the MIR certificates within the transaction', examples: [0] }),
  delegation_count: z
    .int()
    .meta({ description: 'Count of the delegations within the transaction', examples: [0] }),
  stake_cert_count: z
    .int()
    .meta({
      description: 'Count of the stake keys (de)registration within the transaction',
      examples: [0],
    }),
  pool_update_count: z
    .int()
    .meta({
      description:
        'Count of the stake pool registration and update certificates within the transaction',
      examples: [0],
    }),
  pool_retire_count: z
    .int()
    .meta({
      description: 'Count of the stake pool retirement certificates within the transaction',
      examples: [0],
    }),
  asset_mint_or_burn_count: z
    .int()
    .meta({ description: 'Count of asset mints and burns within the transaction', examples: [0] }),
  redeemer_count: z
    .int()
    .meta({ description: 'Count of redeemers within the transaction', examples: [0] }),
  valid_contract: z
    .boolean()
    .meta({ description: 'True if contract script passed validation', examples: [true] }),
  treasury_donation: z
    .string()
    .meta({ description: 'Treasury donation in Lovelaces', examples: ['0'] }),
})

export type TxContent = z.infer<typeof TxContentSchema>

export const TxContentUtxoSchema = z.object({
  hash: z
    .string()
    .meta({
      description: 'Transaction hash',
      examples: ['1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477'],
    }),
  inputs: z.array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Input address',
          examples: [
            'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
          ],
        }),
      amount: z
        .array(
          z
            .object({
              unit: z.string().meta({ description: 'The unit of the value' }),
              quantity: z.string().meta({ description: 'The quantity of the unit' }),
            })
            .meta({ description: 'The sum of all the UTXO per asset' }),
        )
        .meta({
          examples: [
            [
              { unit: 'lovelace', quantity: '42000000' },
              {
                unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
                quantity: '12',
              },
            ],
          ],
        }),
      tx_hash: z
        .string()
        .meta({
          description: 'Hash of the UTXO transaction',
          examples: ['1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0'],
        }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction', examples: [0] }),
      data_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the transaction output datum',
          examples: ['9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710'],
        }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the input',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
      collateral: z
        .boolean()
        .meta({
          description: 'Whether the input is a collateral consumed on script validation failure',
          examples: [false],
        }),
      reference: z
        .boolean()
        .meta({
          description: 'Whether the input is a reference transaction input',
          examples: [false],
        })
        .exactOptional(),
    }),
  ),
  outputs: z.array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Output address',
          examples: [
            'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
          ],
        }),
      amount: z
        .array(
          z
            .object({
              unit: z.string().meta({ description: 'The unit of the value' }),
              quantity: z.string().meta({ description: 'The quantity of the unit' }),
            })
            .meta({ description: 'The sum of all the UTXO per asset' }),
        )
        .meta({
          examples: [
            [
              { unit: 'lovelace', quantity: '42000000' },
              {
                unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
                quantity: '12',
              },
            ],
          ],
        }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction', examples: [0] }),
      data_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the transaction output datum',
          examples: ['9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710'],
        }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      collateral: z
        .boolean()
        .meta({ description: 'Whether the output is a collateral output', examples: [false] }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the output',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
      consumed_by_tx: z
        .string()
        .nullable()
        .meta({
          description:
            'Transaction hash that consumed the UTXO or null for unconsumed UTXOs. Always null for collateral outputs.',
          examples: ['66c29b56952f6085afac3b0632d781af78d020b080063bcfd6c54b8e2b8fed41'],
        })
        .exactOptional(),
    }),
  ),
})

export type TxContentUtxo = z.infer<typeof TxContentUtxoSchema>

export const TxContentStakeAddrSchema = z.array(
  z.object({
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the transaction', examples: [0] }),
    address: z
      .string()
      .meta({
        description: 'Delegation stake address',
        examples: ['stake1u9t3a0tcwune5xrnfjg4q7cpvjlgx9lcv0cuqf5mhfjwrvcwrulda'],
      }),
    registration: z
      .boolean()
      .meta({ description: 'Registration boolean, false if deregistration', examples: [true] }),
  }),
)

export type TxContentStakeAddr = z.infer<typeof TxContentStakeAddrSchema>

export const TxContentDelegationsSchema = z.array(
  z.object({
    index: z
      .int()
      .meta({
        description: 'Index of the certificate within the transaction',
        examples: [0],
        deprecated: true,
      }),
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the transaction', examples: [0] }),
    address: z
      .string()
      .meta({
        description: 'Bech32 delegation stake address',
        examples: ['stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc'],
      }),
    pool_id: z
      .string()
      .meta({
        description: 'Bech32 ID of delegated stake pool',
        examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
      }),
    active_epoch: z
      .int()
      .meta({ description: 'Epoch in which the delegation becomes active', examples: [210] }),
  }),
)

export type TxContentDelegations = z.infer<typeof TxContentDelegationsSchema>

export const TxContentWithdrawalsSchema = z.array(
  z.object({
    address: z
      .string()
      .meta({
        description: 'Bech32 withdrawal address',
        examples: ['stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc'],
      }),
    amount: z
      .string()
      .meta({ description: 'Withdrawal amount in Lovelaces', examples: ['431833601'] }),
  }),
)

export type TxContentWithdrawals = z.infer<typeof TxContentWithdrawalsSchema>

export const TxContentMirsSchema = z.array(
  z.object({
    pot: z
      .enum(['reserve', 'treasury'])
      .meta({ description: 'Source of MIR funds', examples: ['reserve'] }),
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the transaction', examples: [0] }),
    address: z
      .string()
      .meta({
        description: 'Bech32 stake address',
        examples: ['stake1u9r76ypf5fskppa0cmttas05cgcswrttn6jrq4yd7jpdnvc7gt0yc'],
      }),
    amount: z.string().meta({ description: 'MIR amount in Lovelaces', examples: ['431833601'] }),
  }),
)

export type TxContentMirs = z.infer<typeof TxContentMirsSchema>

export const TxContentPoolCertsSchema = z.array(
  z.object({
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the transaction', examples: [0] }),
    pool_id: z
      .string()
      .meta({
        description: 'Bech32 encoded pool ID',
        examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
      }),
    vrf_key: z
      .string()
      .meta({
        description: 'VRF key hash',
        examples: ['0b5245f9934ec2151116fb8ec00f35fd00e0aa3b075c4ed12cce440f999d8233'],
      }),
    pledge: z
      .string()
      .meta({
        description: 'Stake pool certificate pledge in Lovelaces',
        examples: ['5000000000'],
      }),
    margin_cost: z
      .number()
      .meta({ description: 'Margin tax cost of the stake pool', examples: [0.05] }),
    fixed_cost: z
      .string()
      .meta({
        description: 'Fixed tax cost of the stake pool in Lovelaces',
        examples: ['340000000'],
      }),
    reward_account: z
      .string()
      .meta({
        description: 'Bech32 reward account of the stake pool',
        examples: ['stake1uxkptsa4lkr55jleztw43t37vgdn88l6ghclfwuxld2eykgpgvg3f'],
      }),
    owners: z
      .array(z.string().meta({ description: 'Bech32 accounts of the pool owners' }))
      .meta({ examples: [['stake1u98nnlkvkk23vtvf9273uq7cph5ww6u2yq2389psuqet90sv4xv9v']] }),
    metadata: z
      .object({
        url: z
          .string()
          .nullable()
          .meta({
            description: 'URL to the stake pool metadata',
            examples: ['https://stakenuts.com/mainnet.json'],
          }),
        hash: z
          .string()
          .nullable()
          .meta({
            description: 'Hash of the metadata file',
            examples: ['47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c'],
          }),
        ticker: z
          .string()
          .nullable()
          .meta({ description: 'Ticker of the stake pool', examples: ['NUTS'] }),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Name of the stake pool', examples: ['Stake Nuts'] }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of the stake pool', examples: ['The best pool ever'] }),
        homepage: z
          .string()
          .nullable()
          .meta({
            description: 'Home page of the stake pool',
            examples: ['https://stakentus.com/'],
          }),
      })
      .nullable(),
    relays: z.array(
      z.object({
        ipv4: z
          .string()
          .nullable()
          .meta({ description: 'IPv4 address of the relay', examples: ['4.4.4.4'] }),
        ipv6: z
          .string()
          .nullable()
          .meta({
            description: 'IPv6 address of the relay',
            examples: ['https://stakenuts.com/mainnet.json'],
          }),
        dns: z
          .string()
          .nullable()
          .meta({ description: 'DNS name of the relay', examples: ['relay1.stakenuts.com'] }),
        dns_srv: z
          .string()
          .nullable()
          .meta({
            description: 'DNS SRV entry of the relay',
            examples: ['_relays._tcp.relays.stakenuts.com'],
          }),
        port: z.int().meta({ description: 'Network port of the relay', examples: [3001] }),
      }),
    ),
    active_epoch: z
      .int()
      .meta({ description: 'Epoch in which the update becomes active', examples: [210] }),
  }),
)

export type TxContentPoolCerts = z.infer<typeof TxContentPoolCertsSchema>

export const TxContentPoolRetiresSchema = z.array(
  z.object({
    cert_index: z
      .int()
      .meta({ description: 'Index of the certificate within the transaction', examples: [0] }),
    pool_id: z
      .string()
      .meta({
        description: 'Bech32 stake pool ID',
        examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
      }),
    retiring_epoch: z
      .int()
      .meta({ description: 'Epoch in which the pool becomes retired', examples: [216] }),
  }),
)

export type TxContentPoolRetires = z.infer<typeof TxContentPoolRetiresSchema>

export const TxContentMetadataSchema = z
  .array(
    z.object({
      label: z.string().meta({ description: 'Metadata label' }),
      json_metadata: z.xor([z.string(), z.any()]).meta({ description: 'Content of the metadata' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type TxContentMetadata = z.infer<typeof TxContentMetadataSchema>

export const TxContentMetadataCborSchema = z
  .array(
    z.object({
      label: z.string().meta({ description: 'Metadata label' }),
      cbor_metadata: z
        .string()
        .nullable()
        .meta({ description: 'Content of the CBOR metadata', deprecated: true }),
      metadata: z.string().nullable().meta({ description: 'Content of the CBOR metadata in hex' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          label: '1968',
          cbor_metadata: '\\xa100a16b436f6d62696e6174696f6e8601010101010c',
          metadata: 'a100a16b436f6d62696e6174696f6e8601010101010c',
        },
      ],
    ],
  })

export type TxContentMetadataCbor = z.infer<typeof TxContentMetadataCborSchema>

export const TxContentRedeemersSchema = z.array(
  z.object({
    tx_index: z
      .int()
      .meta({ description: 'Index of the redeemer within the transaction', examples: [0] }),
    purpose: z
      .enum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'])
      .meta({ description: 'Validation purpose', examples: ['spend'] }),
    script_hash: z
      .string()
      .meta({
        description: 'Script hash',
        examples: ['ec26b89af41bef0f7585353831cb5da42b5b37185e0c8a526143b824'],
      }),
    redeemer_data_hash: z
      .string()
      .meta({
        description: 'Redeemer data hash',
        examples: ['923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec'],
      }),
    datum_hash: z
      .string()
      .meta({
        description: 'Datum hash',
        examples: ['923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec'],
        deprecated: true,
      }),
    unit_mem: z
      .string()
      .meta({ description: 'The budget in Memory to run a script', examples: ['1700'] }),
    unit_steps: z
      .string()
      .meta({ description: 'The budget in CPU steps to run a script', examples: ['476468'] }),
    fee: z
      .string()
      .meta({ description: 'The fee consumed to run the script', examples: ['172033'] }),
  }),
)

export type TxContentRedeemers = z.infer<typeof TxContentRedeemersSchema>

export const TxContentRequiredSignersSchema = z.array(
  z.object({
    witness_hash: z
      .string()
      .meta({
        description: 'Hash of the witness',
        examples: ['d52e11f3e48436dd42dbec6d88c239732e503b8b7a32af58e5f87625'],
      }),
  }),
)

export type TxContentRequiredSigners = z.infer<typeof TxContentRequiredSignersSchema>

export const TxContentCborSchema = z
  .object({ cbor: z.string().meta({ description: 'CBOR serialized transaction' }) })
  .meta({
    examples: [
      {
        cbor: '84a40081825820203e5b61e0949ffc8fe594727cf7ed73c7396cc2bd212af9a680c9423b5880eb00018282583900f0c60254ecb0addd4c7e40c28fd05b65014ab4c8ecece06c7dcee5a0724bf93336a8225e7ef152b41aea955173be91af19250edea1ddafab1a000f42408258390014beadb876d0a2a593fe2f1b539389e00731290910170e9a1be78e847d2ccdc7af469706878018739bcfde9ae23f009c4ae38aee0a4b4f3a1b0000000253fa0f93021a0002922d031a0303c827a100818258207d3ae39f9a1c916ac7c13f10c7d67c70b870c286a1af71485455c5022a3f391d5840e2f481acd1601a3f39fa976317bba685ddd774621a92611edaaa3df9f48a3b13d8b25ecb2f28b031c1602512418efed3033e463a0dcd22a856c808033cc9e00ff5f6',
      },
    ],
  })

export type TxContentCbor = z.infer<typeof TxContentCborSchema>

export const AccountContentSchema = z.object({
  stake_address: z
    .string()
    .meta({
      description: 'Bech32 stake address',
      examples: ['stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7'],
    }),
  active: z
    .boolean()
    .meta({
      description:
        'Delegation state of the account. **Note:** For registration state, use the `registered` field instead.',
      examples: [true],
    }),
  registered: z
    .boolean()
    .meta({ description: 'Registration state of an account', examples: [true] }),
  active_epoch: z
    .int()
    .nullable()
    .meta({
      description: 'Epoch of the most recent action - registration or deregistration',
      examples: [412],
    }),
  controlled_amount: z
    .string()
    .meta({ description: 'Balance of the account in Lovelaces', examples: ['619154618165'] }),
  rewards_sum: z
    .string()
    .meta({
      description: 'Sum of all rewards for the account in the Lovelaces',
      examples: ['319154618165'],
    }),
  withdrawals_sum: z
    .string()
    .meta({
      description: 'Sum of all the withdrawals for the account in Lovelaces',
      examples: ['12125369253'],
    }),
  reserves_sum: z
    .string()
    .meta({
      description: 'Sum of all  funds from reserves for the account in the Lovelaces',
      examples: ['319154618165'],
    }),
  treasury_sum: z
    .string()
    .meta({
      description: 'Sum of all funds from treasury for the account in the Lovelaces',
      examples: ['12000000'],
    }),
  withdrawable_amount: z
    .string()
    .meta({
      description:
        "Sum of available rewards that haven't been withdrawn yet for the account in the Lovelaces",
      examples: ['319154618165'],
    }),
  pool_id: z
    .string()
    .nullable()
    .meta({
      description: 'Bech32 pool ID to which this account is delegated',
      examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
    }),
  drep_id: z
    .string()
    .nullable()
    .meta({
      description: 'Bech32 drep ID to which this account is delegated',
      examples: ['drep15cfxz9exyn5rx0807zvxfrvslrjqfchrd4d47kv9e0f46uedqtc'],
    }),
})

export type AccountContent = z.infer<typeof AccountContentSchema>

export const AccountRewardContentSchema = z
  .array(
    z.object({
      epoch: z.int().meta({ description: 'Epoch of the associated reward' }),
      amount: z.string().meta({ description: 'Rewards for given epoch in Lovelaces' }),
      pool_id: z.string().meta({ description: 'Bech32 pool ID being delegated to' }),
      type: z
        .enum(['leader', 'member', 'pool_deposit_refund'])
        .meta({ description: 'Type of the reward' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountRewardContent = z.infer<typeof AccountRewardContentSchema>

export const AccountHistoryContentSchema = z
  .array(
    z.object({
      active_epoch: z
        .int()
        .meta({ description: 'Epoch in which the stake was active', examples: [210] }),
      amount: z.string().meta({ description: 'Stake amount in Lovelaces' }),
      pool_id: z.string().meta({ description: 'Bech32 ID of pool being delegated to' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountHistoryContent = z.infer<typeof AccountHistoryContentSchema>

export const AccountDelegationContentSchema = z
  .array(
    z.object({
      active_epoch: z
        .int()
        .meta({ description: 'Epoch in which the delegation becomes active', examples: [210] }),
      tx_hash: z
        .string()
        .meta({ description: 'Hash of the transaction containing the delegation' }),
      amount: z.string().meta({ description: 'Rewards for given epoch in Lovelaces' }),
      pool_id: z.string().meta({ description: 'Bech32 ID of pool being delegated to' }),
      tx_slot: z.int().meta({ description: 'Slot of the transaction containing the delegation' }),
      block_time: z
        .int()
        .meta({
          description:
            'Block creation time in UNIX time of the transaction containing the delegation',
        }),
      block_height: z
        .int()
        .meta({ description: 'Block height of the transaction containing the delegation' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountDelegationContent = z.infer<typeof AccountDelegationContentSchema>

export const AccountRegistrationContentSchema = z
  .array(
    z.object({
      tx_hash: z
        .string()
        .meta({
          description: 'Hash of the transaction containing the (de)registration certificate',
        }),
      action: z
        .enum(['registered', 'deregistered'])
        .meta({ description: 'Action in the certificate' }),
      deposit: z
        .string()
        .nullable()
        .meta({
          description:
            'Deposit in Lovelaces paid at this registration. `null` on `deregistered` rows.',
        }),
      tx_slot: z
        .int()
        .meta({
          description: 'Slot of the transaction containing the (de)registration certificate',
        }),
      block_time: z
        .int()
        .meta({
          description:
            'Block creation time in UNIX time of the transaction containing the (de)registration certificate',
        }),
      block_height: z
        .int()
        .meta({
          description:
            'Block height of the transaction containing the (de)registration certificate',
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountRegistrationContent = z.infer<typeof AccountRegistrationContentSchema>

export const AccountWithdrawalContentSchema = z
  .array(
    z.object({
      tx_hash: z
        .string()
        .meta({ description: 'Hash of the transaction containing the withdrawal' }),
      amount: z.string().meta({ description: 'Withdrawal amount in Lovelaces' }),
      tx_slot: z.int().meta({ description: 'Slot of the transaction containing the withdrawal' }),
      block_time: z
        .int()
        .meta({
          description:
            'Block creation time in UNIX time of the transaction containing the withdrawal',
        }),
      block_height: z
        .int()
        .meta({ description: 'Block height of the transaction containing the withdrawal' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountWithdrawalContent = z.infer<typeof AccountWithdrawalContentSchema>

export const AccountMirContentSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the transaction containing the MIR' }),
      amount: z.string().meta({ description: 'MIR amount in Lovelaces' }),
      tx_slot: z.int().meta({ description: 'Slot of the transaction containing the MIR' }),
      block_time: z
        .int()
        .meta({
          description: 'Block creation time in UNIX time of the transaction containing the MIR',
        }),
      block_height: z
        .int()
        .meta({ description: 'Block height of the transaction containing the MIR' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountMirContent = z.infer<typeof AccountMirContentSchema>

export const AccountAddressesContentSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Address associated with the stake key' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountAddressesContent = z.infer<typeof AccountAddressesContentSchema>

export const AccountAddressesAssetsSchema = z
  .array(
    z
      .object({
        unit: z.string().meta({ description: 'The unit of the value' }),
        quantity: z.string().meta({ description: 'The quantity of the unit' }),
      })
      .meta({
        description: 'The sum of all assets of all addresses associated with a given account',
      }),
  )
  .meta({
    examples: [
      [
        {
          unit: 'd5e6bf0500378d4f0da4e8dde6becec7621cd8cbf5cbb9b87013d4cc537061636542756433343132',
          quantity: '1',
        },
        {
          unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '125',
        },
      ],
    ],
  })

export type AccountAddressesAssets = z.infer<typeof AccountAddressesAssetsSchema>

export const AccountAddressesTotalSchema = z.object({
  stake_address: z
    .string()
    .meta({
      description: 'Bech32 encoded stake address',
      examples: ['stake1u9l5q5jwgelgagzyt6nuaasefgmn8pd25c8e9qpeprq0tdcp0e3uk'],
    }),
  received_sum: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({
          description:
            'The sum of all the UTXO per asset for all addresses associated with the account',
        }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  sent_sum: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({
          description:
            'The sum of all the UTXO per asset for all addresses associated with the account',
        }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  tx_count: z
    .int()
    .meta({
      description: 'Count of all transactions for all addresses associated with the account',
      examples: [12],
    }),
})

export type AccountAddressesTotal = z.infer<typeof AccountAddressesTotalSchema>

export const AccountUtxoContentSchema = z
  .array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Bech32 encoded addresses',
          examples: [
            'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
          ],
        }),
      tx_hash: z.string().meta({ description: 'Transaction hash of the UTXO' }),
      tx_index: z.int().meta({ description: 'UTXO index in the transaction', deprecated: true }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction' }),
      amount: z.array(
        z
          .object({
            unit: z.string().meta({ description: 'The unit of the value' }),
            quantity: z.string().meta({ description: 'The quantity of the unit' }),
          })
          .meta({ description: 'The sum of all the UTXO per asset' }),
      ),
      block: z.string().meta({ description: 'Block hash of the UTXO' }),
      data_hash: z
        .string()
        .nullable()
        .meta({ description: 'The hash of the transaction output datum' }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the output',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountUtxoContent = z.infer<typeof AccountUtxoContentSchema>

export const AccountTransactionsContentSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Bech32 address' }),
      tx_hash: z.string().meta({ description: 'Hash of the transaction' }),
      tx_index: z.int().meta({ description: 'Transaction index within the block' }),
      block_height: z.int().meta({ description: 'Block height' }),
      block_time: z.int().meta({ description: 'Block creation time in UNIX time' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AccountTransactionsContent = z.infer<typeof AccountTransactionsContentSchema>

export const MempoolContentSchema = z
  .array(z.object({ tx_hash: z.string().meta({ description: 'Hash of the transaction' }) }))
  .meta({
    examples: [[{ tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0' }]],
  })

export type MempoolContent = z.infer<typeof MempoolContentSchema>

export const MempoolTxContentSchema = z.object({
  tx: z.object({
    hash: z
      .string()
      .meta({
        description: 'Transaction hash',
        examples: ['1e043f100dce12d107f679685acd2fc0610e10f72a92d412794c9773d11d8477'],
      }),
    output_amount: z
      .array(
        z
          .object({
            unit: z.string().meta({ description: 'The unit of the value' }),
            quantity: z.string().meta({ description: 'The quantity of the unit' }),
          })
          .meta({ description: 'The sum of all the UTXO per asset' }),
      )
      .meta({
        examples: [
          [
            { unit: 'lovelace', quantity: '42000000' },
            {
              unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
              quantity: '12',
            },
          ],
        ],
      }),
    fees: z
      .string()
      .meta({ description: 'Fees of the transaction in Lovelaces', examples: ['182485'] }),
    deposit: z
      .string()
      .meta({ description: 'Deposit within the transaction in Lovelaces', examples: ['0'] }),
    size: z.int().meta({ description: 'Size of the transaction in Bytes', examples: [433] }),
    invalid_before: z
      .string()
      .nullable()
      .meta({
        description: 'Left (included) endpoint of the timelock validity intervals',
        examples: [null],
      }),
    invalid_hereafter: z
      .string()
      .nullable()
      .meta({
        description: 'Right (excluded) endpoint of the timelock validity intervals',
        examples: ['13885913'],
      }),
    utxo_count: z
      .int()
      .meta({ description: 'Count of UTXOs within the transaction', examples: [4] }),
    withdrawal_count: z
      .int()
      .meta({ description: 'Count of the withdrawals within the transaction', examples: [0] }),
    mir_cert_count: z
      .int()
      .meta({ description: 'Count of the MIR certificates within the transaction', examples: [0] }),
    delegation_count: z
      .int()
      .meta({ description: 'Count of the delegations within the transaction', examples: [0] }),
    stake_cert_count: z
      .int()
      .meta({
        description: 'Count of the stake keys (de)registration within the transaction',
        examples: [0],
      }),
    pool_update_count: z
      .int()
      .meta({
        description:
          'Count of the stake pool registration and update certificates within the transaction',
        examples: [0],
      }),
    pool_retire_count: z
      .int()
      .meta({
        description: 'Count of the stake pool retirement certificates within the transaction',
        examples: [0],
      }),
    asset_mint_or_burn_count: z
      .int()
      .meta({
        description: 'Count of asset mints and burns within the transaction',
        examples: [0],
      }),
    redeemer_count: z
      .int()
      .meta({ description: 'Count of redeemers within the transaction', examples: [0] }),
    valid_contract: z
      .boolean()
      .meta({ description: 'True if contract script passed validation', examples: [true] }),
  }),
  inputs: z.array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Input address',
          examples: [
            'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
          ],
        })
        .exactOptional(),
      tx_hash: z
        .string()
        .meta({
          description: 'Hash of the UTXO transaction',
          examples: ['1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0'],
        }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction', examples: [0] }),
      collateral: z
        .boolean()
        .meta({
          description: 'Whether the input is a collateral consumed on script validation failure',
          examples: [false],
        }),
      reference: z
        .boolean()
        .meta({
          description: 'Whether the input is a reference transaction input',
          examples: [false],
        })
        .exactOptional(),
    }),
  ),
  outputs: z.array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Output address',
          examples: [
            'addr1q9ld26v2lv8wvrxxmvg90pn8n8n5k6tdst06q2s856rwmvnueldzuuqmnsye359fqrk8hwvenjnqultn7djtrlft7jnq7dy7wv',
          ],
        }),
      amount: z
        .array(
          z
            .object({
              unit: z.string().meta({ description: 'The unit of the value' }),
              quantity: z.string().meta({ description: 'The quantity of the unit' }),
            })
            .meta({ description: 'The sum of all the UTXO per asset' }),
        )
        .meta({
          examples: [
            [
              { unit: 'lovelace', quantity: '42000000' },
              {
                unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
                quantity: '12',
              },
            ],
          ],
        }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction', examples: [0] }),
      data_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the transaction output datum',
          examples: ['9e478573ab81ea7a8e31891ce0648b81229f408d596a3483e6f4f9b92d3cf710'],
        }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      collateral: z
        .boolean()
        .meta({ description: 'Whether the output is a collateral output', examples: [false] }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the output',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
    }),
  ),
  redeemers: z
    .array(
      z.object({
        tx_index: z
          .int()
          .meta({ description: 'Index of the redeemer within the transaction', examples: [0] }),
        purpose: z
          .enum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'])
          .meta({ description: 'Validation purpose', examples: ['spend'] }),
        unit_mem: z
          .string()
          .meta({ description: 'The budget in Memory to run a script', examples: ['1700'] }),
        unit_steps: z
          .string()
          .meta({ description: 'The budget in CPU steps to run a script', examples: ['476468'] }),
      }),
    )
    .exactOptional(),
})

export type MempoolTxContent = z.infer<typeof MempoolTxContentSchema>

export const MempoolAddressesContentSchema = z
  .array(z.object({ tx_hash: z.string().meta({ description: 'Hash of the transaction' }) }))
  .meta({
    examples: [[{ tx_hash: '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0' }]],
  })

export type MempoolAddressesContent = z.infer<typeof MempoolAddressesContentSchema>

export const TxMetadataLabelsSchema = z
  .array(
    z.object({
      label: z.string().meta({ description: 'Metadata label' }),
      cip10: z.string().nullable().meta({ description: 'CIP10 defined description' }),
      count: z
        .string()
        .meta({ description: 'The count of metadata entries with a specific label' }),
    }),
  )
  .meta({
    examples: [
      [
        { label: '1990', cip10: null, count: '1' },
        { label: '1967', cip10: 'nut.link metadata oracles registry', count: '3' },
        { label: '1968', cip10: 'nut.link metadata oracles data points', count: '16321' },
      ],
    ],
  })

export type TxMetadataLabels = z.infer<typeof TxMetadataLabelsSchema>

export const TxMetadataLabelJsonSchema = z
  .array(
    z.object({
      tx_hash: z
        .string()
        .meta({ description: 'Transaction hash that contains the specific metadata' }),
      json_metadata: z
        .union([z.string(), z.any(), z.array(z.any()), z.int(), z.number(), z.boolean(), z.null()])
        .meta({ description: 'Content of the JSON metadata' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type TxMetadataLabelJson = z.infer<typeof TxMetadataLabelJsonSchema>

export const TxMetadataLabelCborSchema = z
  .array(
    z.object({
      tx_hash: z
        .string()
        .meta({ description: 'Transaction hash that contains the specific metadata' }),
      cbor_metadata: z
        .string()
        .nullable()
        .meta({ description: 'Content of the CBOR metadata', deprecated: true }),
      metadata: z.string().nullable().meta({ description: 'Content of the CBOR metadata in hex' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type TxMetadataLabelCbor = z.infer<typeof TxMetadataLabelCborSchema>

export const AddressContentSchema = z.object({
  address: z
    .string()
    .meta({
      description: 'Bech32 encoded addresses',
      examples: [
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      ],
    }),
  amount: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({ description: 'The sum of all the UTXO per asset' }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  stake_address: z
    .string()
    .nullable()
    .meta({
      description: 'Stake address that controls the key',
      examples: ['stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7'],
    }),
  type: z.enum(['byron', 'shelley']).meta({ description: 'Address era', examples: ['shelley'] }),
  script: z.boolean().meta({ description: 'True if this is a script address', examples: [false] }),
})

export type AddressContent = z.infer<typeof AddressContentSchema>

export const AddressContentExtendedSchema = z.object({
  address: z
    .string()
    .meta({
      description: 'Bech32 encoded addresses',
      examples: [
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      ],
    }),
  amount: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
          decimals: z
            .int()
            .nullable()
            .meta({
              description:
                'Number of decimal places of the asset unit. Primary data source is CIP68 reference NFT with a fallback to off-chain metadata.',
            }),
          has_nft_onchain_metadata: z
            .boolean()
            .meta({
              description: 'True if the latest minting transaction includes metadata (best-effort)',
            }),
        })
        .meta({ description: 'The sum of all the UTXO per asset' }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000', decimals: 6, has_nft_onchain_metadata: false },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
            decimals: null,
            has_nft_onchain_metadata: true,
          },
        ],
      ],
    }),
  stake_address: z
    .string()
    .nullable()
    .meta({
      description: 'Stake address that controls the key',
      examples: ['stake1ux3g2c9dx2nhhehyrezyxpkstartcqmu9hk63qgfkccw5rqttygt7'],
    }),
  type: z.enum(['byron', 'shelley']).meta({ description: 'Address era', examples: ['shelley'] }),
  script: z.boolean().meta({ description: 'True if this is a script address', examples: [false] }),
})

export type AddressContentExtended = z.infer<typeof AddressContentExtendedSchema>

export const AddressContentTotalSchema = z.object({
  address: z
    .string()
    .meta({
      description: 'Bech32 encoded address',
      examples: [
        'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
      ],
    }),
  received_sum: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({ description: 'The sum of all the UTXO per asset' }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  sent_sum: z
    .array(
      z
        .object({
          unit: z.string().meta({ description: 'The unit of the value' }),
          quantity: z.string().meta({ description: 'The quantity of the unit' }),
        })
        .meta({ description: 'The sum of all the UTXO per asset' }),
    )
    .meta({
      examples: [
        [
          { unit: 'lovelace', quantity: '42000000' },
          {
            unit: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
            quantity: '12',
          },
        ],
      ],
    }),
  tx_count: z
    .int()
    .meta({ description: 'Count of all transactions on the address', examples: [12] }),
})

export type AddressContentTotal = z.infer<typeof AddressContentTotalSchema>

export const AddressUtxoContentSchema = z
  .array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Bech32 encoded addresses - useful when querying by payment_cred',
          examples: [
            'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
          ],
        }),
      tx_hash: z.string().meta({ description: 'Transaction hash of the UTXO' }),
      tx_index: z.int().meta({ description: 'UTXO index in the transaction', deprecated: true }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction' }),
      amount: z.array(
        z
          .object({
            unit: z.string().meta({ description: 'The unit of the value' }),
            quantity: z.string().meta({ description: 'The quantity of the unit' }),
          })
          .meta({ description: 'The sum of all the UTXO per asset' }),
      ),
      block: z.string().meta({ description: 'Block hash of the UTXO' }),
      data_hash: z
        .string()
        .nullable()
        .meta({ description: 'The hash of the transaction output datum' }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the output',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AddressUtxoContent = z.infer<typeof AddressUtxoContentSchema>

export const AddressTxsContentSchema = z
  .array(z.string().meta({ description: 'Hash of the transaction' }))
  .meta({
    examples: [
      [
        '2dd15e0ef6e6a17841cb9541c27724072ce4d4b79b91e58432fbaa32d9572531',
        '1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dde628516157f0',
      ],
    ],
  })

export type AddressTxsContent = z.infer<typeof AddressTxsContentSchema>

export const AddressTransactionsContentSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the transaction' }),
      tx_index: z.int().meta({ description: 'Transaction index within the block' }),
      block_height: z.int().meta({ description: 'Block height' }),
      block_time: z.int().meta({ description: 'Block creation time in UNIX time' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AddressTransactionsContent = z.infer<typeof AddressTransactionsContentSchema>

export const PoolListSchema = z
  .array(z.string().meta({ description: 'Bech32 encoded pool ID' }))
  .meta({
    examples: [
      [
        'pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy',
        'pool1hn7hlwrschqykupwwrtdfkvt2u4uaxvsgxyh6z63703p2knj288',
        'pool1ztjyjfsh432eqetadf82uwuxklh28xc85zcphpwq6mmezavzad2',
      ],
    ],
  })

export type PoolList = z.infer<typeof PoolListSchema>

export const PoolListExtendedSchema = z
  .array(
    z.object({
      pool_id: z
        .string()
        .meta({
          description: 'Bech32 encoded pool ID',
          examples: ['pool1z5uqdk7dzdxaae5633fqfcu2eqzy3a3rgtuvy087fdld7yws0xt'],
        }),
      hex: z
        .string()
        .meta({
          description: 'Hexadecimal pool ID.',
          examples: ['0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735'],
        }),
      active_stake: z
        .string()
        .meta({ description: 'Active delegated amount', examples: ['4200000000'] }),
      live_stake: z
        .string()
        .meta({ description: 'Currently delegated amount', examples: ['6900000000'] }),
      live_saturation: z.number().meta({ examples: [0.93] }),
      blocks_minted: z.int().meta({ description: 'Total minted blocks', examples: [69] }),
      declared_pledge: z
        .string()
        .meta({ description: 'Stake pool certificate pledge', examples: ['5000000000'] }),
      margin_cost: z
        .number()
        .meta({ description: 'Margin tax cost of the stake pool', examples: [0.05] }),
      fixed_cost: z
        .string()
        .meta({ description: 'Fixed tax cost of the stake pool', examples: ['340000000'] }),
      metadata: z
        .object({
          url: z
            .string()
            .nullable()
            .meta({
              description: 'URL to the stake pool metadata',
              examples: ['https://stakenuts.com/mainnet.json'],
            }),
          hash: z
            .string()
            .nullable()
            .meta({
              description: 'Hash of the metadata file',
              examples: ['47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c'],
            }),
          error: z
            .object({
              code: z
                .enum([
                  'HASH_MISMATCH',
                  'CONNECTION_ERROR',
                  'HTTP_RESPONSE_ERROR',
                  'DECODE_ERROR',
                  'SIZE_EXCEEDED',
                  'UNKNOWN_ERROR',
                ])
                .meta({ description: 'Stable machine-readable error code.' }),
              message: z.string().meta({ description: 'Human-readable description of the error.' }),
            })
            .meta({ description: 'Present when metadata could not be fetched or validated.' })
            .exactOptional(),
          ticker: z
            .string()
            .nullable()
            .meta({ description: 'Ticker of the stake pool', examples: ['NUTS'] }),
          name: z
            .string()
            .nullable()
            .meta({ description: 'Name of the stake pool', examples: ['Stake Nuts'] }),
          description: z
            .string()
            .nullable()
            .meta({
              description: 'Description of the stake pool',
              examples: ['The best pool ever'],
            }),
          homepage: z
            .string()
            .nullable()
            .meta({
              description: 'Home page of the stake pool',
              examples: ['https://stakentus.com/'],
            }),
        })
        .nullable(),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type PoolListExtended = z.infer<typeof PoolListExtendedSchema>

export const PoolListRetireSchema = z
  .array(
    z.object({
      pool_id: z
        .string()
        .meta({
          description: 'Bech32 encoded pool ID',
          examples: ['pool1z5uqdk7dzdxaae5633fqfcu2eqzy3a3rgtuvy087fdld7yws0xt'],
        }),
      epoch: z.int().meta({ description: 'Retirement epoch number', examples: [242] }),
    }),
  )
  .meta({
    examples: [
      [
        { pool_id: 'pool19u64770wqp6s95gkajc8udheske5e6ljmpq33awxk326zjaza0q', epoch: 225 },
        { pool_id: 'pool1dvla4zq98hpvacv20snndupjrqhuc79zl6gjap565nku6et5zdx', epoch: 215 },
        { pool_id: 'pool1wvccajt4eugjtf3k0ja3exjqdj7t8egsujwhcw4tzj4rzsxzw5w', epoch: 231 },
      ],
    ],
  })

export type PoolListRetire = z.infer<typeof PoolListRetireSchema>

export const PoolSchema = z.object({
  pool_id: z
    .string()
    .meta({
      description: 'Bech32 pool ID',
      examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
    }),
  hex: z
    .string()
    .meta({
      description: 'Hexadecimal pool ID.',
      examples: ['0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735'],
    }),
  vrf_key: z
    .string()
    .meta({
      description: 'VRF key hash',
      examples: ['0b5245f9934ec2151116fb8ec00f35fd00e0aa3b075c4ed12cce440f999d8233'],
    }),
  blocks_minted: z.int().meta({ description: 'Total minted blocks', examples: [69] }),
  blocks_epoch: z
    .int()
    .meta({ description: 'Number of blocks minted in the current epoch', examples: [4] }),
  live_stake: z.string().meta({ examples: ['6900000000'] }),
  live_size: z.number().meta({ examples: [0.42] }),
  live_saturation: z.number().meta({ examples: [0.93] }),
  live_delegators: z.number().meta({ examples: [127] }),
  active_stake: z.string().meta({ examples: ['4200000000'] }),
  active_size: z.number().meta({ examples: [0.43] }),
  declared_pledge: z
    .string()
    .meta({ description: 'Stake pool certificate pledge', examples: ['5000000000'] }),
  live_pledge: z
    .string()
    .meta({ description: 'Stake pool current pledge', examples: ['5000000001'] }),
  margin_cost: z
    .number()
    .meta({ description: 'Margin tax cost of the stake pool', examples: [0.05] }),
  fixed_cost: z
    .string()
    .meta({ description: 'Fixed tax cost of the stake pool', examples: ['340000000'] }),
  reward_account: z
    .string()
    .meta({
      description: 'Bech32 reward account of the stake pool',
      examples: ['stake1uxkptsa4lkr55jleztw43t37vgdn88l6ghclfwuxld2eykgpgvg3f'],
    }),
  owners: z
    .array(z.string().meta({ description: 'Bech32 accounts of the pool owners' }))
    .meta({ examples: [['stake1u98nnlkvkk23vtvf9273uq7cph5ww6u2yq2389psuqet90sv4xv9v']] }),
  registration: z
    .array(z.string().meta({ description: 'Hash of the transaction including registration' }))
    .meta({
      examples: [
        [
          '9f83e5484f543e05b52e99988272a31da373f3aab4c064c76db96643a355d9dc',
          '7ce3b8c433bf401a190d58c8c483d8e3564dfd29ae8633c8b1b3e6c814403e95',
          '3e6e1200ce92977c3fe5996bd4d7d7e192bcb7e231bc762f9f240c76766535b9',
        ],
      ],
    }),
  retirement: z.array(
    z
      .string()
      .meta({
        description: 'Hash of the transaction including retirement',
        examples: ['252f622976d39e646815db75a77289cf16df4ad2b287dd8e3a889ce14c13d1a8'],
      }),
  ),
  calidus_key: z
    .object({
      id: z
        .string()
        .meta({
          description: 'A Bech32-encoded identifier derived from the calidus public key',
          examples: ['calidus15yt3nqapz799tvp2lt8adttt29k6xa2xnltahn655tu4sgcph42p7'],
        }),
      pub_key: z
        .string()
        .meta({
          description:
            'The raw hexadecimal-encoded calidus public key used for verification purposes',
          examples: ['57758911253f6b31df2a87c10eb08a2c9b8450768cb8dd0d378d93f7c2e220f0'],
        }),
      nonce: z
        .int()
        .meta({
          description:
            'A unique number used once to prevent replay attacks and ensure the uniqueness of the key registration',
          examples: [149292000],
        }),
      tx_hash: z
        .string()
        .meta({
          description: 'The transaction hash that submitted the Calidus key registration',
          examples: ['f45ed21c6bc1832cf7f11f4bd6ee47ca9684b4f6f8ff8a398aa2df065eac0ba8'],
        }),
      block_height: z
        .int()
        .meta({
          description: 'The block height at which this key registration was recorded',
          examples: [11548408],
        }),
      block_time: z
        .int()
        .meta({ description: 'Block time of the key registration', examples: [1740858988] }),
      epoch: z.int().meta({ description: 'Epoch number of the key registration', examples: [543] }),
    })
    .nullable()
    .meta({ description: 'Last valid Calidus key for the pool' }),
})

export type Pool = z.infer<typeof PoolSchema>

export const PoolHistorySchema = z.array(
  z.object({
    epoch: z.int().meta({ description: 'Epoch number', examples: [233] }),
    blocks: z.int().meta({ description: 'Number of blocks created by pool', examples: [22] }),
    active_stake: z
      .string()
      .meta({
        description: 'Active (Snapshot of live stake 2 epochs ago) stake in Lovelaces',
        examples: ['20485965693569'],
      }),
    active_size: z
      .number()
      .meta({
        description: 'Pool size (percentage) of overall active stake at that epoch',
        examples: [1.2345],
      }),
    delegators_count: z
      .int()
      .meta({ description: 'Number of delegators for epoch', examples: [115] }),
    rewards: z
      .string()
      .meta({
        description: 'Total rewards received before distribution to delegators',
        examples: ['206936253674159'],
      }),
    fees: z.string().meta({ description: 'Pool operator rewards', examples: ['1290968354'] }),
  }),
)

export type PoolHistory = z.infer<typeof PoolHistorySchema>

export const PoolMetadataSchema = z.object({
  pool_id: z
    .string()
    .meta({
      description: 'Bech32 pool ID',
      examples: ['pool1pu5jlj4q9w9jlxeu370a3c9myx47md5j5m2str0naunn2q3lkdy'],
    }),
  hex: z
    .string()
    .meta({
      description: 'Hexadecimal pool ID',
      examples: ['0f292fcaa02b8b2f9b3c8f9fd8e0bb21abedb692a6d5058df3ef2735'],
    }),
  url: z
    .string()
    .nullable()
    .meta({
      description: 'URL to the stake pool metadata',
      examples: ['https://stakenuts.com/mainnet.json'],
    }),
  hash: z
    .string()
    .nullable()
    .meta({
      description: 'Hash of the metadata file',
      examples: ['47c0c68cb57f4a5b4a87bad896fc274678e7aea98e200fa14a1cb40c0cab1d8c'],
    }),
  error: z
    .object({
      code: z
        .enum([
          'HASH_MISMATCH',
          'CONNECTION_ERROR',
          'HTTP_RESPONSE_ERROR',
          'DECODE_ERROR',
          'SIZE_EXCEEDED',
          'UNKNOWN_ERROR',
        ])
        .meta({ description: 'Stable machine-readable error code.' }),
      message: z.string().meta({ description: 'Human-readable description of the error.' }),
    })
    .meta({ description: 'Present when metadata could not be fetched or validated.' })
    .exactOptional(),
  ticker: z
    .string()
    .nullable()
    .meta({ description: 'Ticker of the stake pool', examples: ['NUTS'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the stake pool', examples: ['Stake Nuts'] }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Description of the stake pool', examples: ['The best pool ever'] }),
  homepage: z
    .string()
    .nullable()
    .meta({ description: 'Home page of the stake pool', examples: ['https://stakentus.com/'] }),
})

export type PoolMetadata = z.infer<typeof PoolMetadataSchema>

export const EmptyObjectSchema = z.object({})

export type EmptyObject = z.infer<typeof EmptyObjectSchema>

export const PoolRelaysSchema = z.array(
  z.object({
    ipv4: z
      .string()
      .nullable()
      .meta({ description: 'IPv4 address of the relay', examples: ['4.4.4.4'] }),
    ipv6: z
      .string()
      .nullable()
      .meta({
        description: 'IPv6 address of the relay',
        examples: ['https://stakenuts.com/mainnet.json'],
      }),
    dns: z
      .string()
      .nullable()
      .meta({ description: 'DNS name of the relay', examples: ['relay1.stakenuts.com'] }),
    dns_srv: z
      .string()
      .nullable()
      .meta({
        description: 'DNS SRV entry of the relay',
        examples: ['_relays._tcp.relays.stakenuts.com'],
      }),
    port: z.int().meta({ description: 'Network port of the relay', examples: [3001] }),
  }),
)

export type PoolRelays = z.infer<typeof PoolRelaysSchema>

export const PoolDelegatorsSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Bech32 encoded stake addresses' }),
      live_stake: z.string().meta({ description: 'Currently delegated amount' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type PoolDelegators = z.infer<typeof PoolDelegatorsSchema>

export const PoolBlocksSchema = z
  .array(z.string().meta({ description: 'Block hashes' }))
  .meta({
    examples: [
      [
        'd8982ca42cfe76b747cc681d35d671050a9e41e9cfe26573eb214e94fe6ff21d',
        '026436c539e2ce84c7f77ffe669f4e4bbbb3b9c53512e5857dcba8bb0b4e9a8c',
        'bcc8487f419b8c668a18ea2120822a05df6dfe1de1f0fac3feba88cf760f303c',
        '86bf7b4a274e0f8ec9816171667c1b4a0cfc661dc21563f271acea9482b62df7',
      ],
    ],
  })

export type PoolBlocks = z.infer<typeof PoolBlocksSchema>

export const PoolUpdatesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Transaction ID' }),
      cert_index: z.int().meta({ description: 'Certificate within the transaction' }),
      action: z
        .enum(['registered', 'deregistered'])
        .meta({ description: 'Action in the certificate' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type PoolUpdates = z.infer<typeof PoolUpdatesSchema>

export const PoolVotesSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the proposal transaction.' }),
      cert_index: z
        .int()
        .meta({ description: 'Index of the certificate within the proposal transaction.' }),
      vote: z
        .enum(['yes', 'no', 'abstain'])
        .meta({ description: 'The Vote. Can be one of yes, no, abstain.' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          tx_hash: 'b302de601defdf11a5261ed31a263804dac4a582a888c998ce24dec5',
          cert_index: 2,
          vote: 'yes',
        },
      ],
    ],
  })

export type PoolVotes = z.infer<typeof PoolVotesSchema>

export const AssetsSchema = z
  .array(
    z.object({
      asset: z.string().meta({ description: 'Asset identifier' }),
      quantity: z.string().meta({ description: 'Current asset quantity' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type Assets = z.infer<typeof AssetsSchema>

export const AssetSchema = z.object({
  asset: z
    .string()
    .meta({
      description: 'Hex-encoded asset full name',
      examples: ['b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e'],
    }),
  policy_id: z
    .string()
    .meta({
      description: 'Policy ID of the asset',
      examples: ['b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a7'],
    }),
  asset_name: z
    .string()
    .nullable()
    .meta({ description: 'Hex-encoded asset name of the asset', examples: ['6e7574636f696e'] }),
  fingerprint: z
    .string()
    .meta({
      description: 'CIP14 based user-facing fingerprint',
      examples: ['asset1pkpwyknlvul7az0xx8czhl60pyel45rpje4z8w'],
    }),
  quantity: z.string().meta({ description: 'Current asset quantity', examples: ['12000'] }),
  initial_mint_tx_hash: z
    .string()
    .meta({
      description: 'ID of the initial minting transaction',
      examples: ['6804edf9712d2b619edb6ac86861fe93a730693183a262b165fcc1ba1bc99cad'],
    }),
  mint_or_burn_count: z
    .int()
    .meta({ description: 'Count of mint and burn transactions', examples: [1] }),
  onchain_metadata: z
    .any()
    .nullable()
    .meta({
      description:
        'On-chain metadata which SHOULD adhere to the valid standards,\nbased on which we perform the look up and display the asset\n(best effort)\n',
    }),
  onchain_metadata_standard: z
    .enum(['CIP25v1', 'CIP25v2', 'CIP68v1', 'CIP68v2', 'CIP68v3'])
    .nullable()
    .meta({
      description:
        'If on-chain metadata passes validation, we display the standard\nunder which it is valid\n',
    })
    .exactOptional(),
  onchain_metadata_extra: z
    .string()
    .nullable()
    .meta({ description: 'Arbitrary plutus data (CIP68).\n' })
    .exactOptional(),
  metadata: z
    .object({
      name: z.string().meta({ description: 'Asset name', examples: ['nutcoin'] }),
      description: z
        .string()
        .meta({ description: 'Asset description', examples: ['The Nut Coin'] }),
      ticker: z
        .string()
        .nullable()
        .meta({ examples: ['nutc'] }),
      url: z
        .string()
        .nullable()
        .meta({ description: 'Asset website', examples: ['https://www.stakenuts.com/'] }),
      logo: z
        .string()
        .nullable()
        .meta({
          description: 'Base64 encoded logo of the asset',
          examples: [
            'iVBORw0KGgoAAAANSUhEUgAAADAAAAAoCAYAAAC4h3lxAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QA/wD/AP+gvaeTAAAAB3RJTUUH5QITCDUPjqwFHwAAB9xJREFUWMPVWXtsU9cZ/8499/r6dZ3E9rUdO7ZDEgglFWO8KaOsJW0pCLRKrN1AqqYVkqoqrYo0ja7bpElru1WairStFKY9WzaE1E1tx+jokKqwtqFNyhKahEJJyJNgJ37E9r1+3HvO/sFR4vhx7SBtfH/F3/l93/f7ne/4PBxEKYU72dj/ZfH772v1TU+HtqbTaX8wOO01GPQpRVH7JEm+vGHDuq6z7/8jUSoHKtaBKkEUFUXdajDy1hUrmrs6zn/wWS7m7pZVjMUirKGUTnzc+e9xLcTrPPVfZzDz06Sc2lyQGEIyAPzT7Xa+dvE/3e+XLaCxoflHsVj8MAAYs74aa/WHoenwvpkZKeFy2Z5NJlOPUkqXZccFwSSrKjlyffjLH+TL6XTUGTGL/6hklD3ldIrj2M5MRmkLBMcvaRLQ1Nj88sxM/HCBfMP+eu/OYGDqe6l0WmpoqJ/88upgrU7HrQNA/cFg6MlkKiLlBtVUO40cx54BgHvLIT/HJLvdeqh/4NKxogKWN7fsCoUi7xTLxLJ4vLq6ak//wKVOrdXtttrTDMPsqJA8AAAwDErdu3VL3alTf5ma9eWCpoKhn5dKpCiqJxicPucQPVu0FHaInn35yHMcKwPAa4SQ3QCwFgDWUko3qSr5vqqSgTypuEg4Mo/zvA74/Y0rZSnZU8akSHV17k2fXfy0txjI5224kEym1s/1EUI7LBbztweHrkzkizn49LP6U6feepFSeggAQK/n04SQZ8bGrxdeQjZrbRvGzLH5hcibRqOhPplMfS1fIY5jz4xPDBdcGggho2h3z9sOLRazdG3wqp9SMgUlzGZ17SSEPsRx7J8CwfGu3PF57WhqqjfN/VxVJUxKUrIdITAXKpDJKFscosdfaFy0u+/K9aXTmXe0kAcAmA5Nng5Hbj6Tj/wCAYFAcN7uEY3GXGazMSHLqVVFapgBoMPna9yqhRAAgCTJMa3YUjZPgNFkSlWYx5eUkx+0tKx83V3rF+cVYJjruWCe133DIXqMmrNrFSDabRcWkywYmG5XFOW6aHcfb9324CoAgMmbo9MIoXkneCajiAihV/c/8eSiBSw4BxyiZxQA6m7H7FBKT2CMn2MY5jFFUX6ZO+5w2j8aHZ7YH40FByrJD5DnHGAY5uTtIA8AgBDaR4F2Yxb3WizCgmtA4ObUPSazodduqz3Suu0hf0U1cjvgdNSJ1dWWveFwdDUAtAiC2Uopdcdi8c9Zlh3GmDGl05mtAKAvo47EcdwThJCjqqpWFxALlNITomg73tff21GRAJez7iVK4WGGYfoJIQduBsbm7UrLm1ueCoUiv65kpiilw1ZbzcFoZOYoIcRTAn6eYZgXJm+Oni+Vd3YJbdyweSch9HlK6SpVVfcyDDq7Yf3m2XPBIXraKyV/a4b9UkLawbLsZgB4rwR8CyGkw13r+5fX27BckwBAEJ47oKpk8+DgUIdod7fV1vqOAMDrlZLPmqKoB+rrvXIgOP6w0WjYy3Ls5RL4bUk52bVm9fqnCk7M3CXU2ND8+MxM7BcIIftiyRYyntcdHh0bmr0wfmXl6p2SJB2KRmP3l4j7zejYUFtRAQAAgslm1Bv4nyGEDpYiIwjmjw0G/RjP866JiclNqqqWfKLq9fyZkdHBBXcnl9O71GDgD8bj0ncRQqZ8sRgzL9yYHH2pqICsOUTPLgA4CXNeZFmzWIS/YhYfjUZmvqPjuceSckrz25pS2h2cmlhbaBwhzr6kfsnL8Xhif55YYFl23Y3Jkdl7EVMoUSA4/q6qqNsBIPd11e52u45FwtG3CSH7yiEPAGC1Vt9dXGBmanDoygFLlbAjtzZCCMyC6VeaOpA1l9N7l1kwtauKaozHE28YTQaQpeR7+TqjxXheR0fHhhgt2CX1S3clEtKC16HL5djYe+niBU0CcmYA2W21/Qih5ZqDcoxlMZ24MaJJAABA87IVJ8Lh6N65Pr1B/+LIyLUfAhRZQvnM6ah7ZDHkAQB0vK6/HHxNTc2ruT5Zkldn/y5LACFk+2LIAwAwCGl6yGSt88KHXbmrBCHkqEgAz+vWLFZALJb4qNwYhFDhCSknkSwnQ4sVgDFeWg7+gQe2r1tAmkGTFQlACHWVg89nhJA9ot3dphV/eeCLp/Pw6K5IQP0S39uLFXCLwDG7zf1cKZxD9LSlUunHc/12u/2t2Vzl/rzu8zb8PZlM7bwdQgDgPK/nX2nddt+53//ht3LW2dS0fF0iLj2vquojuQFmwXRucPBKa8UCmpe1iOFwpAsAfLdJBFBKwVIlXJ2JxqKCxbwyHkvoCkAlv9/71U+7Oq+UJWDZ0hViJBL1cRynbNq0sSeeiPl6ei4NqIqq6TSmlB7X6bjuTEY5pgWfzwxGPZhMpt39/b3vzvWXFGCzulZjjM/DrauDwcAr8bjcgzGjZUuVBMH8k2uDX7wCAFDr8n2LEPI7SqmhTP6SzVbz6MDlz0/nDpT8EmOM22HOvUeWU2wp8iyLgRL6hk7Hrc2SBwC4MTlykmXZRozxn00mbVcphNA5jJmV+chr6oDd5l6jN/A/TqfSuwEAGITGMIsvGo3GTwTB3Dc2NjGSxdZYq4VIOOoNBANnKE0XPXE3brjHOTQ08k2MmVZOxzVJCbkFIQSCYEphzPaFQuGzTpfjb319PZ8UFXin/5OvrHPg/9HueAH/BSUqOuNZm4fyAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIxLTAyLTE5VDA4OjUyOjI1KzAwOjAwCmFGlgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMS0wMi0xOVQwODo1MjoyMyswMDowMBjsyxAAAAAASUVORK5CYII=',
          ],
        }),
      decimals: z
        .int()
        .max(255)
        .nullable()
        .meta({ description: 'Number of decimal places of the asset unit', examples: [6] }),
    })
    .nullable()
    .meta({
      description:
        'Off-chain metadata fetched from GitHub based on network.\nMainnet: https://github.com/cardano-foundation/cardano-token-registry/\nTestnet: https://github.com/input-output-hk/metadata-registry-testnet/\n',
    }),
})

export type Asset = z.infer<typeof AssetSchema>

export const AssetHistorySchema = z
  .array(
    z.object({
      tx_hash: z
        .string()
        .meta({ description: 'Hash of the transaction containing the asset action' }),
      action: z
        .enum(['minted', 'burned'])
        .meta({ description: 'Action executed upon the asset policy' }),
      amount: z.string().meta({ description: 'Asset amount of the specific action' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AssetHistory = z.infer<typeof AssetHistorySchema>

export const AssetTxsSchema = z
  .array(z.string().meta({ description: 'Hash of the transaction' }))
  .meta({
    examples: [
      [
        '8788591983aa73981fc92d6cddbbe643959f5a784e84b8bee0db15823f575a5b',
        '52e748c4dec58b687b90b0b40d383b9fe1f24c1a833b7395cdf07dd67859f46f',
        'e8073fd5318ff43eca18a852527166aa8008bee9ee9e891f585612b7e4ba700b',
      ],
    ],
  })

export type AssetTxs = z.infer<typeof AssetTxsSchema>

export const AssetTransactionsSchema = z
  .array(
    z.object({
      tx_hash: z.string().meta({ description: 'Hash of the transaction' }),
      tx_index: z.int().meta({ description: 'Transaction index within the block' }),
      block_height: z.int().meta({ description: 'Block height' }),
      block_time: z
        .int()
        .meta({ description: 'Block creation time in UNIX time', examples: [1635505891] }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AssetTransactions = z.infer<typeof AssetTransactionsSchema>

export const AssetAddressesSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Address containing the specific asset' }),
      quantity: z.string().meta({ description: 'Asset quantity on the specific address' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AssetAddresses = z.infer<typeof AssetAddressesSchema>

export const AssetUtxoContentSchema = z
  .array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Bech32 encoded address holding the UTxO',
          examples: [
            'addr1qxfdlum57a0083mnth9y583jvdcv5a9nwj5lzv9v34t9tl7wmz90ahznykuhr4ykwvfrge8yc63c6lpf7345yd5h59nq885d05',
          ],
        }),
      tx_hash: z.string().meta({ description: 'Transaction hash of the UTXO' }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction' }),
      amount: z.array(
        z
          .object({
            unit: z.string().meta({ description: 'The unit of the value' }),
            quantity: z.string().meta({ description: 'The quantity of the unit' }),
          })
          .meta({ description: 'The sum of all the UTXO per asset' }),
      ),
      block: z.string().meta({ description: 'Block hash of the UTXO' }),
      block_height: z.int().meta({ description: 'Block number of the UTXO', examples: [5804427] }),
      block_time: z.int().meta({ description: 'UNIX time of the block', examples: [1622754311] }),
      data_hash: z
        .string()
        .nullable()
        .meta({ description: 'The hash of the transaction output datum' }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      inline_datum_json: z
        .object({})
        .nullable()
        .meta({ description: 'JSON representation of the inline datum' }),
      reference_script_hash: z
        .string()
        .nullable()
        .meta({
          description: 'The hash of the reference script of the output',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type AssetUtxoContent = z.infer<typeof AssetUtxoContentSchema>

export const AssetPolicySchema = z
  .array(
    z.object({
      asset: z
        .string()
        .meta({ description: 'Concatenation of the policy_id and hex-encoded asset_name' }),
      quantity: z.string().meta({ description: 'Current asset quantity' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a76e7574636f696e',
          quantity: '1',
        },
        {
          asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb38a766e',
          quantity: '100000',
        },
        {
          asset: 'b0d07d45fe9514f80213f4020e5a61241458be626841cde717cb574636f696e',
          quantity: '18605647',
        },
      ],
    ],
  })

export type AssetPolicy = z.infer<typeof AssetPolicySchema>

export const ScriptsSchema = z
  .array(z.object({ script_hash: z.string().meta({ description: 'Script hash' }) }))
  .meta({
    examples: [
      [
        { script_hash: '13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1' },
        { script_hash: 'e1457a0c47dfb7a2f6b8fbb059bdceab163c05d34f195b87b9f2b30e' },
        { script_hash: 'a6e63c0ff05c96943d1cc30bf53112ffff0f34b45986021ca058ec54' },
      ],
    ],
  })

export type Scripts = z.infer<typeof ScriptsSchema>

export const ScriptSchema = z.object({
  script_hash: z
    .string()
    .meta({
      description: 'Script hash',
      examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
    }),
  type: z
    .enum(['timelock', 'plutusV1', 'plutusV2', 'plutusV3'])
    .meta({ description: 'Type of the script language', examples: ['plutusV1'] }),
  serialised_size: z
    .int()
    .nullable()
    .meta({
      description: 'The size of the CBOR serialised script, if a Plutus script',
      examples: [3119],
    }),
})

export type Script = z.infer<typeof ScriptSchema>

export const ScriptJsonSchema = z
  .object({
    json: z
      .union([z.string(), z.any(), z.array(z.any()), z.int(), z.number(), z.boolean(), z.null()])
      .meta({ description: 'JSON contents of the `timelock` script, null for `plutus` scripts' }),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ScriptJson = z.infer<typeof ScriptJsonSchema>

export const ScriptCborSchema = z
  .object({
    cbor: z
      .string()
      .nullable()
      .meta({ description: 'CBOR contents of the `plutus` script, null for `timelocks`' }),
  })
  .meta({ examples: [{ cbor: '4e4d01000033222220051200120011' }] })

export type ScriptCbor = z.infer<typeof ScriptCborSchema>

export const ScriptRedeemersSchema = z.array(
  z.object({
    tx_hash: z
      .string()
      .meta({
        description: 'Hash of the transaction',
        examples: ['1a0570af966fb355a7160e4f82d5a80b8681b7955f5d44bec0dce628516157f0'],
      }),
    tx_index: z
      .int()
      .meta({ description: 'The index of the redeemer pointer in the transaction', examples: [0] }),
    purpose: z
      .enum(['spend', 'mint', 'cert', 'reward', 'vote', 'propose'])
      .meta({ description: 'Validation purpose', examples: ['spend'] }),
    redeemer_data_hash: z
      .string()
      .meta({
        description: 'Datum hash of the redeemer',
        examples: ['923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec'],
      }),
    datum_hash: z
      .string()
      .meta({
        description: 'Datum hash',
        examples: ['923918e403bf43c34b4ef6b48eb2ee04babed17320d8d1b9ff9ad086e86f44ec'],
        deprecated: true,
      }),
    unit_mem: z
      .string()
      .meta({ description: 'The budget in Memory to run a script', examples: ['1700'] }),
    unit_steps: z
      .string()
      .meta({ description: 'The budget in CPU steps to run a script', examples: ['476468'] }),
    fee: z
      .string()
      .meta({ description: 'The fee consumed to run the script', examples: ['172033'] }),
  }),
)

export type ScriptRedeemers = z.infer<typeof ScriptRedeemersSchema>

export const ScriptUtxosSchema = z
  .array(
    z.object({
      address: z
        .string()
        .meta({
          description: 'Bech32 encoded address of the UTXO holding the reference script',
          examples: [
            'addr1qxqs59lphg8g6qndelq8xwqn60ag3aeyfcp33c2kdp46a09re5df3pzwwmyq946axfcejy5n4x0y99wqpgtp2gd0k09qsgy6pz',
          ],
        }),
      tx_hash: z.string().meta({ description: 'Transaction hash of the UTXO' }),
      output_index: z.int().meta({ description: 'UTXO index in the transaction' }),
      amount: z.array(
        z
          .object({
            unit: z.string().meta({ description: 'The unit of the value' }),
            quantity: z.string().meta({ description: 'The quantity of the unit' }),
          })
          .meta({ description: 'The sum of all the UTXO per asset' }),
      ),
      block: z.string().meta({ description: 'Block hash of the UTXO' }),
      data_hash: z
        .string()
        .nullable()
        .meta({ description: 'The hash of the transaction output datum' }),
      inline_datum: z
        .string()
        .nullable()
        .meta({ description: 'CBOR encoded inline datum', examples: ['19a6aa'] }),
      reference_script_hash: z
        .string()
        .meta({
          description:
            'The hash of the reference script of the output. Equals the queried script hash.',
          examples: ['13a3efd825703a352a8f71f4e2758d08c28c564e8dfcce9f77776ad1'],
        }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type ScriptUtxos = z.infer<typeof ScriptUtxosSchema>

export const ScriptDatumSchema = z
  .object({ json_value: z.any().meta({ description: 'JSON content of the datum' }) })
  .meta({ examples: [{ json_value: { int: 42 } }] })

export type ScriptDatum = z.infer<typeof ScriptDatumSchema>

export const ScriptDatumCborSchema = z
  .object({ cbor: z.string().meta({ description: 'CBOR serialized datum' }) })
  .meta({ examples: [{ cbor: '19a6aa' }] })

export type ScriptDatumCbor = z.infer<typeof ScriptDatumCborSchema>

export const UtilsAddressesXpubSchema = z
  .object({
    xpub: z.string().meta({ description: 'Script hash' }),
    role: z.int().meta({ description: 'Account role' }),
    index: z.int().meta({ description: 'Address index' }),
    address: z.string().meta({ description: 'Derived address' }),
  })
  .meta({
    examples: [
      [
        {
          xpub: 'd507c8f866691bd96e131334c355188b1a1d0b2fa0ab11545075aab332d77d9eb19657ad13ee581b56b0f8d744d66ca356b93d42fe176b3de007d53e9c4c4e7a',
          role: 0,
          index: 0,
          address:
            'addr1q90sqnljxky88s0jsnps48jd872p7znzwym0jpzqnax6qs5nfrlkaatu28n0qzmqh7f2cpksxhpc9jefx3wrl0a2wu8q5amen7',
        },
      ],
    ],
  })

export type UtilsAddressesXpub = z.infer<typeof UtilsAddressesXpubSchema>

export const MetricsSchema = z
  .array(
    z.object({
      time: z
        .int()
        .meta({
          description: 'Starting time of the call count interval (ends midnight UTC) in UNIX time',
        }),
      calls: z.int().meta({ description: 'Sum of all calls for a particular day' }),
    }),
  )
  .meta({
    examples: [
      [
        { time: 1612543884, calls: 42 },
        { time: 1614523884, calls: 6942 },
      ],
    ],
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const MetricsEndpointsSchema = z
  .array(
    z.object({
      time: z
        .int()
        .meta({
          description: 'Starting time of the call count interval (ends midnight UTC) in UNIX time',
        }),
      calls: z.int().meta({ description: 'Sum of all calls for a particular day and endpoint' }),
      endpoint: z.string().meta({ description: 'Endpoint parent name' }),
    }),
  )
  .meta({
    examples: [
      [
        { time: 1612543814, calls: 182, endpoint: 'block' },
        { time: 1612543814, calls: 42, endpoint: 'epoch' },
        { time: 1612543812, calls: 775, endpoint: 'block' },
        { time: 1612523884, calls: 4, endpoint: 'epoch' },
        { time: 1612553884, calls: 89794, endpoint: 'block' },
      ],
    ],
  })

export type MetricsEndpoints = z.infer<typeof MetricsEndpointsSchema>

export const NetworkSchema = z.object({
  supply: z.object({
    max: z
      .string()
      .meta({ description: 'Maximum supply in Lovelaces', examples: ['45000000000000000'] }),
    total: z
      .string()
      .meta({
        description: 'Current total (max supply - reserves) supply in Lovelaces',
        examples: ['32890715183299160'],
      }),
    circulating: z
      .string()
      .meta({
        description: 'Current circulating (UTXOs + withdrawables) supply in Lovelaces',
        examples: ['32412601976210393'],
      }),
    locked: z
      .string()
      .meta({
        description: 'Current supply locked by scripts in Lovelaces',
        examples: ['125006953355'],
      }),
    treasury: z
      .string()
      .meta({ description: 'Current supply locked in treasury', examples: ['98635632000000'] }),
    reserves: z
      .string()
      .meta({ description: 'Current supply locked in reserves', examples: ['46635632000000'] }),
  }),
  stake: z.object({
    live: z
      .string()
      .meta({ description: 'Current live stake in Lovelaces', examples: ['23204950463991654'] }),
    active: z
      .string()
      .meta({ description: 'Current active stake in Lovelaces', examples: ['22210233523456321'] }),
  }),
})

export type Network = z.infer<typeof NetworkSchema>

export const NetworkErasSchema = z
  .array(
    z.object({
      start: z
        .object({
          time: z
            .int()
            .meta({ description: 'Time in seconds relative to the start time of the network' }),
          slot: z.int().meta({ description: 'Absolute slot number' }),
          epoch: z.int().meta({ description: 'Epoch number' }),
        })
        .meta({
          description: 'Start of the blockchain era,\nrelative to the start of the network\n',
        }),
      end: z
        .object({
          time: z
            .int()
            .meta({ description: 'Time in seconds relative to the start time of the network' }),
          slot: z.int().meta({ description: 'Absolute slot number' }),
          epoch: z.int().meta({ description: 'Epoch number' }),
        })
        .meta({
          description: 'End of the blockchain era,\nrelative to the start of the network\n',
        }),
      parameters: z
        .object({
          epoch_length: z.int().meta({ description: 'Epoch length in number of slots' }),
          slot_length: z.int().meta({ description: 'Slot length in seconds' }),
          safe_zone: z
            .int()
            .meta({
              description: 'Zone in which it is guaranteed that no hard fork can take place',
            }),
        })
        .meta({ description: 'Era parameters' }),
    }),
  )
  .meta({
    examples: [
      [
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
    ],
  })

export type NetworkEras = z.infer<typeof NetworkErasSchema>

export const ProjectIdSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'project_id',
  description:
    'There are multiple token types available based on network you choose\nwhen creating a Blockfrost a project, for a list of token types\nsee available networks.\n',
}

export const _400Response = {
  description: 'Bad request',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [400] }),
        error: z.string().meta({ examples: ['Bad Request'] }),
        message: z.string().meta({ examples: ['Backend did not understand your request.'] }),
      }),
    },
  },
}
export const _403Response = {
  description: 'Authentication secret is missing or invalid',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [403] }),
        error: z.string().meta({ examples: ['Forbidden'] }),
        message: z.string().meta({ examples: ['Invalid project token.'] }),
      }),
    },
  },
}
export const _404Response = {
  description: 'Component not found',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [404] }),
        error: z.string().meta({ examples: ['Not Found'] }),
        message: z.string().meta({ examples: ['The requested component has not been found.'] }),
      }),
    },
  },
}
export const _418Response = {
  description:
    'IP has been auto-banned for extensive sending of requests after usage limit has been reached',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [418] }),
        error: z.string().meta({ examples: ['Requested Banned'] }),
        message: z.string().meta({ examples: ['IP has been auto-banned for flooding.'] }),
      }),
    },
  },
}
export const _425Response = {
  description: 'Mempool is already full, not accepting new txs straight away',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [425] }),
        error: z.string().meta({ examples: ['Mempool Full'] }),
        message: z
          .string()
          .meta({ examples: ['Mempool is full, please try resubmitting again later.'] }),
      }),
    },
  },
}
export const _429Response = {
  description: 'Usage limit reached',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [429] }),
        error: z.string().meta({ examples: ['Project Over Limit'] }),
        message: z.string().meta({ examples: ['Usage is over limit.'] }),
      }),
    },
  },
}
export const _500Response = {
  description: 'Internal Server Error',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [500] }),
        error: z.string().meta({ examples: ['Internal Server Error'] }),
        message: z
          .string()
          .meta({ examples: ['An unexpected response was received from the backend.'] }),
      }),
    },
  },
}
export const _4252Response = {
  description: 'Pin queue is currently full, not accepting new txs straight away',
  content: {
    'application/json': {
      schema: z.object({
        status_code: z.int().meta({ examples: [425] }),
        error: z.string().meta({ examples: ['Pin Queue Full'] }),
        message: z
          .string()
          .meta({
            examples: ['Your pin queue is currently full, please try pinning again later.'],
          }),
      }),
    },
  },
}

export const getHandler = defineHandler({
  response: z.object({
    url: z.string().meta({ examples: ['https://blockfrost.io/'] }),
    version: z.string().meta({ examples: ['0.1.0'] }),
  }),
})

export const getHealthHandler = defineHandler({
  response: z.object({ is_healthy: z.boolean().meta({ examples: [true] }) }),
})

export const getHealthClockHandler = defineHandler({
  response: z.object({
    server_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1603400958947] }),
  }),
})

export const getBlocksLatestHandler = defineHandler({ response: BlockContentSchema })

export const getBlocksLatestTxsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: BlockContentTxsSchema,
})

export const getBlocksLatestTxsCborHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: BlockContentTxsCborSchema,
})

export const getBlocksHashOrNumberHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  response: BlockContentSchema,
})

export const getBlocksHashOrNumberNextHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: BlockContentArraySchema,
})

export const getBlocksHashOrNumberPreviousHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: BlockContentArraySchema,
})

export const getBlocksSlotSlotNumberHandler = defineHandler({
  param: z.object({
    slot_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BlockContentSchema,
})

export const getBlocksEpochEpochNumberSlotSlotNumberHandler = defineHandler({
  param: z.object({
    epoch_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    slot_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BlockContentSchema,
})

export const getBlocksHashOrNumberTxsHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: BlockContentTxsSchema,
})

export const getBlocksHashOrNumberTxsCborHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: BlockContentTxsCborSchema,
})

export const getBlocksHashOrNumberAddressesHandler = defineHandler({
  param: z.object({ hash_or_number: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: BlockContentAddressesSchema,
})

export const getGenesisHandler = defineHandler({ response: GenesisContentSchema })

export const getGovernanceCommitteeHandler = defineHandler({ response: CommitteeSchema })

export const getGovernanceCommitteeVotesHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: CommitteeVotesSchema,
})

export const getGovernanceCommitteeCcIdVotesHandler = defineHandler({
  param: z.object({ cc_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: CommitteeVotesSchema,
})

export const getGovernanceDrepsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    order_by: z.literal('amount').exactOptional(),
    retired: z.stringbool().exactOptional(),
    expired: z.stringbool().exactOptional(),
  }),
  response: DrepsSchema,
})

export const getGovernanceDrepsDrepIdHandler = defineHandler({
  param: z.object({ drep_id: z.string() }),
  response: DrepSchema,
})

export const getGovernanceDrepsDrepIdDelegatorsHandler = defineHandler({
  param: z.object({ drep_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: DrepDelegatorsSchema,
})

export const getGovernanceDrepsDrepIdMetadataHandler = defineHandler({
  param: z.object({ drep_id: z.string() }),
  response: DrepMetadataSchema,
})

export const getGovernanceDrepsDrepIdUpdatesHandler = defineHandler({
  param: z.object({ drep_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: DrepUpdatesSchema,
})

export const getGovernanceDrepsDrepIdVotesHandler = defineHandler({
  param: z.object({ drep_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: DrepVotesSchema,
})

export const getGovernanceProposalsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ProposalsSchema,
})

export const getGovernanceProposalsTxHashCertIndexHandler = defineHandler({
  param: z.object({
    tx_hash: z.string(),
    cert_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProposalSchema,
})

export const getGovernanceProposalsTxHashCertIndexParametersHandler = defineHandler({
  param: z.object({
    tx_hash: z.string(),
    cert_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProposalParametersSchema,
})

export const getGovernanceProposalsTxHashCertIndexWithdrawalsHandler = defineHandler({
  param: z.object({
    tx_hash: z.string(),
    cert_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ProposalWithdrawalsSchema,
})

export const getGovernanceProposalsTxHashCertIndexVotesHandler = defineHandler({
  param: z.object({
    tx_hash: z.string(),
    cert_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ProposalVotesSchema,
})

export const getGovernanceProposalsTxHashCertIndexMetadataHandler = defineHandler({
  param: z.object({
    tx_hash: z.string(),
    cert_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProposalMetadataSchema,
})

export const getGovernanceProposalsGovActionIdHandler = defineHandler({
  param: z.object({ gov_action_id: z.string() }),
  response: ProposalSchema,
})

export const getGovernanceProposalsGovActionIdParametersHandler = defineHandler({
  param: z.object({ gov_action_id: z.string() }),
  response: ProposalParametersSchema,
})

export const getGovernanceProposalsGovActionIdWithdrawalsHandler = defineHandler({
  param: z.object({ gov_action_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ProposalWithdrawalsSchema,
})

export const getGovernanceProposalsGovActionIdVotesHandler = defineHandler({
  param: z.object({ gov_action_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ProposalVotesSchema,
})

export const getGovernanceProposalsGovActionIdMetadataHandler = defineHandler({
  param: z.object({ gov_action_id: z.string() }),
  response: ProposalMetadataV2Schema,
})

export const getEpochsLatestHandler = defineHandler({ response: EpochContentSchema })

export const getEpochsLatestParametersHandler = defineHandler({ response: EpochParamContentSchema })

export const getEpochsNumberHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EpochContentSchema,
})

export const getEpochsNumberNextHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: EpochContentArraySchema,
})

export const getEpochsNumberPreviousHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: EpochContentArraySchema,
})

export const getEpochsNumberStakesHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: EpochStakeContentSchema,
})

export const getEpochsNumberStakesPoolIdHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    pool_id: z.string(),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
  }),
  response: EpochStakePoolContentSchema,
})

export const getEpochsNumberBlocksHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: EpochBlockContentSchema,
})

export const getEpochsNumberBlocksPoolIdHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    pool_id: z.string(),
  }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: EpochBlockContentSchema,
})

export const getEpochsNumberParametersHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EpochParamContentSchema,
})

export const getTxsHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentSchema,
})

export const getTxsHashUtxosHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentUtxoSchema,
})

export const getTxsHashStakesHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentStakeAddrSchema,
})

export const getTxsHashDelegationsHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentDelegationsSchema,
})

export const getTxsHashWithdrawalsHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentWithdrawalsSchema,
})

export const getTxsHashMirsHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentMirsSchema,
})

export const getTxsHashPoolUpdatesHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentPoolCertsSchema,
})

export const getTxsHashPoolRetiresHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentPoolRetiresSchema,
})

export const getTxsHashMetadataHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentMetadataSchema,
})

export const getTxsHashMetadataCborHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentMetadataCborSchema,
})

export const getTxsHashRedeemersHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentRedeemersSchema,
})

export const getTxsHashRequiredSignersHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentRequiredSignersSchema,
})

export const getTxsHashCborHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: TxContentCborSchema,
})

export const postTxSubmitHandler = defineHandler({
  response: z
    .hex()
    .length(64)
    .meta({ examples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'] }),
})

export const getAccountsStakeAddressHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  response: AccountContentSchema,
})

export const getAccountsStakeAddressRewardsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountRewardContentSchema,
})

export const getAccountsStakeAddressHistoryHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountHistoryContentSchema,
})

export const getAccountsStakeAddressDelegationsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountDelegationContentSchema,
})

export const getAccountsStakeAddressRegistrationsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountRegistrationContentSchema,
})

export const getAccountsStakeAddressWithdrawalsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountWithdrawalContentSchema,
})

export const getAccountsStakeAddressMirsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountMirContentSchema,
})

export const getAccountsStakeAddressAddressesHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountAddressesContentSchema,
})

export const getAccountsStakeAddressAddressesAssetsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountAddressesAssetsSchema,
})

export const getAccountsStakeAddressAddressesTotalHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  response: AccountAddressesTotalSchema,
})

export const getAccountsStakeAddressUtxosHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AccountUtxoContentSchema,
})

export const getAccountsStakeAddressTransactionsHandler = defineHandler({
  param: z.object({ stake_address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: AccountTransactionsContentSchema,
})

export const getMempoolHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: MempoolContentSchema,
})

export const getMempoolHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: MempoolTxContentSchema,
})

export const getMempoolAddressesAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: MempoolAddressesContentSchema,
})

export const getMetadataTxsLabelsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: TxMetadataLabelsSchema,
})

export const getMetadataTxsLabelsLabelHandler = defineHandler({
  param: z.object({ label: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: TxMetadataLabelJsonSchema,
})

export const getMetadataTxsLabelsLabelCborHandler = defineHandler({
  param: z.object({ label: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: TxMetadataLabelCborSchema,
})

export const getAddressesAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: AddressContentSchema,
})

export const getAddressesAddressExtendedHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: AddressContentExtendedSchema,
})

export const getAddressesAddressTotalHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: AddressContentTotalSchema,
})

export const getAddressesAddressUtxosHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AddressUtxoContentSchema,
})

export const getAddressesAddressUtxosAssetHandler = defineHandler({
  param: z.object({ address: z.string(), asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AddressUtxoContentSchema,
})

export const getAddressesAddressTxsHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AddressTxsContentSchema,
})

export const getAddressesAddressTransactionsHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: AddressTransactionsContentSchema,
})

export const getPoolsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolListSchema,
})

export const getPoolsExtendedHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolListExtendedSchema,
})

export const getPoolsRetiredHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolListRetireSchema,
})

export const getPoolsRetiringHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolListRetireSchema,
})

export const getPoolsPoolIdHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  response: PoolSchema,
})

export const getPoolsPoolIdHistoryHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolHistorySchema,
})

export const getPoolsPoolIdMetadataHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  response: z.union([PoolMetadataSchema, EmptyObjectSchema]),
})

export const getPoolsPoolIdRelaysHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  response: PoolRelaysSchema,
})

export const getPoolsPoolIdDelegatorsHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolDelegatorsSchema,
})

export const getPoolsPoolIdBlocksHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolBlocksSchema,
})

export const getPoolsPoolIdUpdatesHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolUpdatesSchema,
})

export const getPoolsPoolIdVotesHandler = defineHandler({
  param: z.object({ pool_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: PoolVotesSchema,
})

export const getAssetsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AssetsSchema,
})

export const getAssetsAssetHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  response: AssetSchema,
})

export const getAssetsAssetHistoryHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AssetHistorySchema,
})

export const getAssetsAssetTxsHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AssetTxsSchema,
})

export const getAssetsAssetTransactionsHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: AssetTransactionsSchema,
})

export const getAssetsAssetAddressesHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AssetAddressesSchema,
})

export const getAssetsAssetUtxosHandler = defineHandler({
  param: z.object({ asset: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: AssetUtxoContentSchema,
})

export const getAssetsPolicyPolicyIdHandler = defineHandler({
  param: z.object({ policy_id: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: AssetPolicySchema,
})

export const getScriptsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ScriptsSchema,
})

export const getScriptsScriptHashHandler = defineHandler({
  param: z.object({ script_hash: z.string() }),
  response: ScriptSchema,
})

export const getScriptsScriptHashJsonHandler = defineHandler({
  param: z.object({ script_hash: z.string() }),
  response: ScriptJsonSchema,
})

export const getScriptsScriptHashCborHandler = defineHandler({
  param: z.object({ script_hash: z.string() }),
  response: ScriptCborSchema,
})

export const getScriptsScriptHashRedeemersHandler = defineHandler({
  param: z.object({ script_hash: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ScriptRedeemersSchema,
})

export const getScriptsScriptHashUtxosHandler = defineHandler({
  param: z.object({ script_hash: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: ScriptUtxosSchema,
})

export const getScriptsDatumDatumHashHandler = defineHandler({
  param: z.object({ datum_hash: z.string() }),
  response: ScriptDatumSchema,
})

export const getScriptsDatumDatumHashCborHandler = defineHandler({
  param: z.object({ datum_hash: z.string() }),
  response: ScriptDatumCborSchema,
})

export const getUtilsAddressesXpubXpubRoleIndexHandler = defineHandler({
  param: z.object({
    xpub: z.string(),
    role: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: UtilsAddressesXpubSchema,
})

export const postUtilsTxsEvaluateHandler = defineHandler({
  query: z.object({
    version: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(5)
      .exactOptional(),
  }),
  header: z.object({ 'content-type': z.literal('application/cbor') }),
  response: z.any(),
})

export const postUtilsTxsEvaluateUtxosHandler = defineHandler({
  query: z.object({
    version: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(5)
      .exactOptional(),
  }),
  header: z.object({ 'content-type': z.literal('application/json') }),
  json: z.object({
    cbor: z.string().meta({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
    additionalUtxoSet: z
      .array(
        z
          .array(
            z.union([
              z
                .object({
                  txId: z
                    .string()
                    .meta({ description: 'Transaction hash for the input' })
                    .exactOptional(),
                  index: z
                    .number()
                    .meta({ description: 'Index of the output within the transaction' })
                    .exactOptional(),
                })
                .meta({ description: 'TxIn' }),
              z
                .object({
                  address: z.string().meta({ description: 'Output address' }),
                  value: z.object({
                    coins: z.number().meta({ description: 'Lovelace amount' }),
                    assets: z
                      .record(z.string(), z.number())
                      .meta({ description: 'Assets amount' })
                      .exactOptional(),
                  }),
                  datum_hash: z.string().exactOptional(),
                  datum: z.any().exactOptional(),
                  script: z.any().exactOptional(),
                })
                .meta({ description: 'TxOut' }),
            ]),
          )
          .length(2),
      )
      .meta({
        description:
          'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
      })
      .exactOptional(),
  }),
  response: z.any(),
})

export const postIpfsAddHandler = defineHandler({
  form: z.object({ file: z.file().exactOptional() }),
  response: z.object({
    name: z.string().meta({ description: 'Name of the file', examples: ['README.md'] }),
    ipfs_hash: z
      .string()
      .meta({
        description: 'IPFS hash of the file',
        examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'],
      }),
    size: z.string().meta({ description: 'IPFS node size in Bytes', examples: ['125297'] }),
  }),
})

export const getIpfsGatewayIPFSPathHandler = defineHandler({
  param: z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) }),
})

export const postIpfsPinAddIPFSPathHandler = defineHandler({
  param: z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) }),
  query: z.object({ filecoin: z.stringbool().exactOptional() }),
  response: z.object({
    ipfs_hash: z
      .string()
      .meta({
        description: 'IPFS hash of the pinned object',
        examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
      }),
    state: z
      .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
      .meta({ description: 'State of the pin action', examples: ['queued'] }),
    filecoin: z.boolean().meta({ description: 'Whether filecoin was used to pin the resource.' }),
  }),
})

export const getIpfsPinListHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(21474836),
      )
      .default(1)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: z.array(
    z.object({
      time_created: z
        .int()
        .meta({
          description: 'Creation time of the IPFS object on our backends',
          examples: [1615551024],
        }),
      time_pinned: z
        .int()
        .meta({
          description: 'Pin time of the IPFS object on our backends',
          examples: [1615551024],
        }),
      ipfs_hash: z
        .string()
        .meta({
          description: 'IPFS hash of the pinned object',
          examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
        }),
      size: z
        .string()
        .meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
      state: z
        .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
        .meta({
          description:
            'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
          examples: ['pinned'],
        }),
      filecoin: z.boolean().meta({ description: 'Whether filecoin was used to pin the resource.' }),
    }),
  ),
})

export const getIpfsPinListIPFSPathHandler = defineHandler({
  param: z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }),
  response: z.object({
    time_created: z
      .int()
      .meta({
        description: 'Time of the creation of the IPFS object on our backends',
        examples: [1615551024],
      }),
    time_pinned: z
      .int()
      .meta({
        description: 'Time of the pin of the IPFS object on our backends',
        examples: [1615551024],
      }),
    ipfs_hash: z
      .string()
      .meta({
        description: 'IPFS hash of the pinned object',
        examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
      }),
    size: z.string().meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
    state: z
      .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
      .meta({
        description:
          'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
        examples: ['pinned'],
      }),
    filecoin: z.boolean().meta({ description: 'Whether filecoin was used to pin the resource.' }),
  }),
})

export const postIpfsPinRemoveIPFSPathHandler = defineHandler({
  param: z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }),
  response: z.object({
    ipfs_hash: z
      .string()
      .meta({
        description: 'IPFS hash of the pinned object',
        examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
      }),
    state: z
      .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
      .meta({ description: 'State of the pin action', examples: ['unpinned'] }),
  }),
})

export const getMetricsHandler = defineHandler({ response: MetricsSchema })

export const getMetricsEndpointsHandler = defineHandler({ response: MetricsEndpointsSchema })

export const getNetworkHandler = defineHandler({ response: NetworkSchema })

export const getNetworkErasHandler = defineHandler({ response: NetworkErasSchema })
