import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssetOnchainMetadataCip25Schema = type({
  name: type('string').describe('Name of the asset'),
  image: type('string | string[]').describe('URI(s) of the associated asset'),
  'description?': type('string | string[]').describe('Additional description'),
  'mediaType?': type('string').describe('Mime sub-type of image'),
  'files?': type(
    type({
      'name?': type('string').describe('Name of the file'),
      mediaType: type('string').describe('Mime sub-type of image'),
      src: type('string | string[]').describe('URI pointing to a resource of this mime type'),
      '+': 'delete',
    }),
  ).array(),
  '+': 'delete',
})
  .describe(
    'On-chain metadata stored in the minting transaction under label 721,\nwhich adheres to https://cips.cardano.org/cips/cip25/\n',
  )
  .configure({ ref: 'asset_onchain_metadata_cip25' })

export type AssetOnchainMetadataCip25 = typeof AssetOnchainMetadataCip25Schema.infer

export const OnchainMetadataCip25Schema = AssetOnchainMetadataCip25Schema

export type OnchainMetadataCip25 = typeof OnchainMetadataCip25Schema.infer

export const AssetOnchainMetadataCip68Ft333Schema = type({
  name: type('string').describe('Name of the asset'),
  description: type('string').describe('Additional description'),
  'logo?': type('string').describe('URI(s) of the associated asset'),
  'ticker?': type('string').describe('Ticker'),
  'decimals?': type('number').describe('Number of decimals'),
  '+': 'delete',
})
  .describe(
    'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 333 FT Standard https://cips.cardano.org/cips/cip68/\n',
  )
  .configure({ ref: 'asset_onchain_metadata_cip68_ft_333' })

export type AssetOnchainMetadataCip68Ft333 = typeof AssetOnchainMetadataCip68Ft333Schema.infer

export const OnchainMetadataCip68Ft333Schema = AssetOnchainMetadataCip68Ft333Schema

export type OnchainMetadataCip68Ft333 = typeof OnchainMetadataCip68Ft333Schema.infer

export const AssetOnchainMetadataCip68Nft222Schema = type({
  name: type('string').describe('Name of the asset'),
  image: type('string').describe('URI(s) of the associated asset'),
  'description?': type('string').describe('Additional description'),
  'mediaType?': type('string').describe('Mime sub-type of image'),
  'files?': type(
    type({
      'name?': type('string').describe('Name of the file'),
      mediaType: type('string').describe('Mime sub-type of image'),
      src: type('string | string[]').describe('URI pointing to a resource of this mime type'),
      '+': 'delete',
    }),
  ).array(),
  '+': 'delete',
})
  .describe(
    'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  )
  .configure({ ref: 'asset_onchain_metadata_cip68_nft_222' })

export type AssetOnchainMetadataCip68Nft222 = typeof AssetOnchainMetadataCip68Nft222Schema.infer

export const OnchainMetadataCip68Nft222Schema = AssetOnchainMetadataCip68Nft222Schema

export type OnchainMetadataCip68Nft222 = typeof OnchainMetadataCip68Nft222Schema.infer

export const AssetOnchainMetadataCip68Rft444Schema = type({
  name: type('string').describe('Name of the asset'),
  image: type('string').describe('URI(s) of the associated asset'),
  'description?': type('string').describe('Additional description'),
  'mediaType?': type('string').describe('Mime sub-type of image'),
  'decimals?': type('number').describe('Number of decimals'),
  'files?': type(
    type({
      'name?': type('string').describe('Name of the file'),
      mediaType: type('string').describe('Mime sub-type of image'),
      src: type('string | string[]').describe('URI pointing to a resource of this mime type'),
      '+': 'delete',
    }),
  ).array(),
  '+': 'delete',
})
  .describe(
    'On-chain metadata stored in the datum of the reference NFT output\nwhich adheres to 222 NFT Standard https://cips.cardano.org/cips/cip68/\n',
  )
  .configure({ ref: 'asset_onchain_metadata_cip68_rft_444' })

export type AssetOnchainMetadataCip68Rft444 = typeof AssetOnchainMetadataCip68Rft444Schema.infer

export const OnchainMetadataCip68Rft444Schema = AssetOnchainMetadataCip68Rft444Schema

export type OnchainMetadataCip68Rft444 = typeof OnchainMetadataCip68Rft444Schema.infer

export const BlockContentSchema = type({
  time: type('number.integer').describe('Block creation time in UNIX time'),
  height: type('number.integer | null').describe('Block number'),
  hash: type('string').describe('Hash of the block'),
  slot: type('number.integer | null').describe('Slot number'),
  epoch: type('number.integer | null').describe('Epoch number'),
  epoch_slot: type('number.integer | null').describe('Slot within the epoch'),
  slot_leader: type('string').describe(
    'Bech32 ID of the slot leader or specific block description in case there is no slot leader',
  ),
  size: type('number.integer').describe('Block size in Bytes'),
  tx_count: type('number.integer').describe('Number of transactions in the block'),
  output: type('string | null').describe('Total output within the block in Lovelaces'),
  fees: type('string | null').describe('Total fees within the block in Lovelaces'),
  block_vrf: type(
    type('string').narrow(
      (data, ctx) => [...data].length === 65 || ctx.mustBe('exactly 65 characters'),
    ),
  )
    .or('null')
    .describe('VRF key of the block'),
  op_cert: type('string | null').describe(
    'The hash of the operational certificate of the block producer',
  ),
  op_cert_counter: type('string | null').describe(
    'The value of the counter used to produce the operational certificate',
  ),
  previous_block: type('string | null').describe('Hash of the previous block'),
  next_block: type('string | null').describe('Hash of the next block'),
  confirmations: type('number.integer').describe('Number of block confirmations'),
}).configure({ ref: 'block_content' })

export type BlockContent = typeof BlockContentSchema.infer

export const BlockContentTxsSchema = type(type('string').describe('Hash of the transaction'))
  .array()
  .configure({ ref: 'block_content_txs' })

export type BlockContentTxs = typeof BlockContentTxsSchema.infer

export const BlockContentTxsCborSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction'),
    cbor: type('string').describe('CBOR representation of the transaction data'),
  }),
)
  .array()
  .configure({ ref: 'block_content_txs_cbor' })

export type BlockContentTxsCbor = typeof BlockContentTxsCborSchema.infer

export const BlockContentArraySchema = type(BlockContentSchema)
  .array()
  .configure({ ref: 'block_content_array' })

export type BlockContentArray = typeof BlockContentArraySchema.infer

export const BlockContentAddressesSchema = type(
  type({
    address: type('string').describe('Address that was affected in the specified block'),
    transactions: type(type({ tx_hash: 'string' }))
      .array()
      .describe(
        'List of transactions containing the address either in their inputs or outputs. Sorted by transaction index within a block, ascending.',
      ),
  }),
)
  .array()
  .configure({ ref: 'block_content_addresses' })

export type BlockContentAddresses = typeof BlockContentAddressesSchema.infer

export const GenesisContentSchema = type({
  active_slots_coefficient: type('number').describe(
    'The proportion of slots in which blocks should be issued',
  ),
  update_quorum: type('number.integer').describe(
    'Determines the quorum needed for votes on the protocol parameter updates',
  ),
  max_lovelace_supply: type('string').describe('The total number of lovelace in the system'),
  network_magic: type('number.integer').describe('Network identifier'),
  epoch_length: type('number.integer').describe('Number of slots in an epoch'),
  system_start: type('number.integer').describe('Time of slot 0 in UNIX time'),
  slots_per_kes_period: type('number.integer').describe('Number of slots in an KES period'),
  slot_length: type('number.integer').describe('Duration of one slot in seconds'),
  max_kes_evolutions: type('number.integer').describe(
    'The maximum number of time a KES key can be evolved before a pool operator must create a new operational certificate',
  ),
  security_param: type('number.integer').describe('Security parameter k'),
}).configure({ ref: 'genesis_content' })

export type GenesisContent = typeof GenesisContentSchema.infer

export const CommitteeSchema = type({
  gov_action_id: type('string | null').describe(
    'CIP-129 Governance Action Identifier of the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
  ),
  proposal_tx_hash: type('string | null').describe(
    'Hash of the transaction containing the `NewCommittee` action that seated this committee. `null` for the Conway-genesis committee.',
  ),
  proposal_index: type('number.integer | null').describe(
    'Index of the proposal within its transaction. `null` for the Conway-genesis committee.',
  ),
  is_dissolved: type('boolean').describe(
    'True iff an enacted `NoConfidence` governance action has dissolved this committee.',
  ),
  quorum: type({ numerator: 'number.integer', denominator: 'number.integer' }).describe(
    'Voting threshold of the committee.',
  ),
  members: type(
    type({
      cc_cold_id: type('string').describe(
        'CIP-129 bech32 encoded cold credential (`cc_cold1...`).',
      ),
      cc_cold_hex: type('string').describe('Hex of the raw 28-byte cold key/script hash.'),
      cc_cold_has_script: 'boolean',
      cc_hot_id: type('string | null').describe(
        'CIP-129 bech32 encoded current hot credential (`cc_hot1...`). `null` unless `status` is `authorized`.',
      ),
      cc_hot_hex: 'string | null',
      cc_hot_has_script: 'boolean | null',
      status: type("'authorized' | 'not_authorized' | 'resigned'").describe(
        "`authorized` — member has a currently active hot key. `not_authorized` — member has never authorized a hot key. `resigned` — member's most recent on-chain event is a resignation certificate.",
      ),
      expiration_epoch: type('number.integer').describe(
        "Epoch at which this member's term expires.",
      ),
    }),
  )
    .array()
    .describe('Members of the committee.'),
}).configure({ ref: 'committee' })

export type Committee = typeof CommitteeSchema.infer

export const CommitteeVotesSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the vote transaction.'),
    voter_hot_id: type('string').describe(
      'CIP-129 bech32 encoded hot credential of the committee member that cast this vote (`cc_hot1...`).',
    ),
    proposal_id: type('string').describe(
      'CIP-129 Governance Action Identifier of the proposal being voted on.',
    ),
    proposal_tx_hash: type('string').describe('Hash of the proposal transaction.'),
    proposal_index: type('number.integer').describe(
      'Index of the proposal within its transaction.',
    ),
    governance_type: type(
      "'hard_fork_initiation' | 'new_committee' | 'new_constitution' | 'info_action' | 'no_confidence' | 'parameter_change' | 'treasury_withdrawals'",
    ).describe('Type of the governance action being voted on.'),
    vote: type("'yes' | 'no' | 'abstain'").describe('The Vote. Can be one of yes, no, abstain.'),
    metadata_url: type('string | null').describe(
      'Voting anchor URL — pointer to the off-chain rationale published by the voter.',
    ),
    metadata_hash: type('string | null').describe('Hex hash of the off-chain anchor document.'),
    block_height: type('number.integer').describe('Block height of the vote transaction.'),
    block_time: type('number.integer').describe(
      'Block creation time in UNIX time of the vote transaction.',
    ),
  }),
)
  .array()
  .configure({ ref: 'committee_votes' })

export type CommitteeVotes = typeof CommitteeVotesSchema.infer

export const DrepsSchema = type(
  type({
    drep_id: type('string').describe('The Bech32 encoded DRep address'),
    hex: type('string').describe('The raw bytes of the DRep'),
    amount: type('string').describe('The total amount of voting power this DRep is delegated.'),
    has_script: type('boolean').describe(
      "Flag indicating whether this DRep's credential is a script hash",
    ),
    retired: type('boolean').describe(
      'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
    ),
    expired: type('boolean').describe(
      'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
    ),
    last_active_epoch: type('number.integer | null').describe(
      'Epoch of the most recent action - registration, update, deregistration or voting',
    ),
    metadata: type(
      type({
        url: type('string').describe('URL to the drep metadata'),
        hash: type('string').describe('Hash of the metadata file'),
        json_metadata: type(
          'string | unknown | unknown[] | number.integer | number | boolean | null',
        ).describe('Content of the JSON metadata (validated CIP-119)'),
        bytes: type('string | null').describe('Content of the metadata (raw)'),
        'error?': type({
          code: type(
            "'HASH_MISMATCH' | 'CONNECTION_ERROR' | 'HTTP_RESPONSE_ERROR' | 'DECODE_ERROR' | 'SIZE_EXCEEDED' | 'UNKNOWN_ERROR'",
          ).describe('Stable machine-readable error code.'),
          message: type('string').describe('Human-readable description of the error.'),
        }).describe('Present when metadata could not be fetched or validated.'),
      }),
    )
      .or('null')
      .describe(
        "Off-chain metadata associated with the DRep's latest registration.\n`null` when the DRep has no registration anchor (e.g. special DReps such as\n`drep_always_abstain` / `drep_always_no_confidence`). When an anchor exists but\nthe off-chain content could not be fetched or validated, `error` is populated and\n`json_metadata` / `bytes` are `null`.\n",
      ),
  }),
)
  .array()
  .configure({ ref: 'dreps' })

export type Dreps = typeof DrepsSchema.infer

export const DrepSchema = type({
  drep_id: type('string').describe('Bech32 encoded DRep address'),
  hex: type('string').describe('The raw bytes of the DRep'),
  amount: type('string').describe('The total amount of voting power this DRep is delegated.'),
  active: type('boolean').describe('Registration state of the DRep'),
  active_epoch: type('number.integer | null').describe('Epoch of the most recent registration'),
  has_script: type('boolean').describe(
    "Flag indicating whether this DRep's credential is a script hash",
  ),
  retired: type('boolean').describe(
    'Registration state of the DRep. Set to `true` if the DRep has been deregistered; otherwise, `false`.',
  ),
  expired: type('boolean').describe(
    'Whether the DRep has been inactive for a consecutive number of epochs (determined by an epoch parameter `drep_activity`)',
  ),
  last_active_epoch: type('number.integer | null').describe(
    'Epoch of the most recent action - registration, update, deregistration or voting',
  ),
}).configure({ ref: 'drep' })

export type Drep = typeof DrepSchema.infer

export const DrepDelegatorsSchema = type(
  type({
    address: type('string').describe('Bech32 encoded stake addresses'),
    amount: type('string').describe('Currently delegated amount'),
  }),
)
  .array()
  .configure({ ref: 'drep_delegators' })

export type DrepDelegators = typeof DrepDelegatorsSchema.infer

export const DrepMetadataSchema = type({
  drep_id: type('string').describe('Bech32 encoded addresses'),
  hex: type('string').describe('The raw bytes of the DRep'),
  url: type('string').describe('URL to the drep metadata'),
  hash: type('string').describe('Hash of the metadata file'),
  json_metadata: type(
    'string | unknown | unknown[] | number.integer | number | boolean | null',
  ).describe('Content of the JSON metadata (validated CIP-119)'),
  bytes: type('string | null').describe('Content of the metadata (raw)'),
  'error?': type({
    code: type(
      "'HASH_MISMATCH' | 'CONNECTION_ERROR' | 'HTTP_RESPONSE_ERROR' | 'DECODE_ERROR' | 'SIZE_EXCEEDED' | 'UNKNOWN_ERROR'",
    ).describe('Stable machine-readable error code.'),
    message: type('string').describe('Human-readable description of the error.'),
  }).describe('Present when metadata could not be fetched or validated.'),
}).configure({ ref: 'drep_metadata' })

export type DrepMetadata = typeof DrepMetadataSchema.infer

export const DrepUpdatesSchema = type(
  type({
    tx_hash: type('string').describe('Transaction ID'),
    cert_index: type('number.integer').describe(
      'Index of the certificate within the update transaction.',
    ),
    action: type("'registered' | 'deregistered' | 'updated'").describe('Action in the certificate'),
    deposit: type('string | null').describe(
      'Deposit in Lovelaces paid at this registration. `null` on `deregistered` and `updated` rows.',
    ),
  }),
)
  .array()
  .configure({ ref: 'drep_updates' })

export type DrepUpdates = typeof DrepUpdatesSchema.infer

export const DrepVotesSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the vote transaction.'),
    cert_index: type('number.integer').describe(
      'Index of the certificate within the vote transaction.',
    ),
    proposal_id: type('string').describe(
      'Governance Action Identifier (CIP-0129) of the proposal being voted on.',
    ),
    proposal_tx_hash: type('string').describe('Hash of the proposal transaction.'),
    proposal_cert_index: type('number.integer').describe(
      'Index of the certificate within the proposal transaction.',
    ),
    vote: type("'yes' | 'no' | 'abstain'").describe('The Vote. Can be one of yes, no, abstain.'),
  }),
)
  .array()
  .configure({ ref: 'drep_votes' })

export type DrepVotes = typeof DrepVotesSchema.infer

export const ProposalsSchema = type(
  type({
    id: type('string').describe('Governance Action Identifier (CIP-0129)'),
    tx_hash: type('string').describe('Hash of the proposal transaction.'),
    cert_index: type('number.integer').describe(
      'Index of the certificate within the proposal transaction.',
    ),
    governance_type: type(
      "'hard_fork_initiation' | 'new_committee' | 'new_constitution' | 'info_action' | 'no_confidence' | 'parameter_change' | 'treasury_withdrawals'",
    ).describe('Type of proposal.'),
  }),
)
  .array()
  .configure({ ref: 'proposals' })

export type Proposals = typeof ProposalsSchema.infer

export const ProposalSchema = type({
  id: type('string').describe('Governance Action Identifier (CIP-0129)'),
  tx_hash: type('string').describe('Hash of the proposal transaction.'),
  cert_index: type('number.integer').describe(
    'Index of the certificate within the proposal transaction.',
  ),
  governance_type: type(
    "'hard_fork_initiation' | 'new_committee' | 'new_constitution' | 'info_action' | 'no_confidence' | 'parameter_change' | 'treasury_withdrawals'",
  ).describe('Type of proposal.'),
  governance_description: type('unknown | null').describe(
    'An object describing the content of this GovActionProposal in a readable way.',
  ),
  deposit: type('string').describe('The deposit amount paid for this proposal.'),
  return_address: type('string').describe(
    'Bech32 stake address of the reward address to receive the deposit when it is repaid.',
  ),
  ratified_epoch: type('number.integer | null').describe(
    'The epoch at which the proposal was ratified. Null if the proposal has not been ratified.',
  ),
  enacted_epoch: type('number.integer | null').describe(
    'The epoch at which the proposal was enacted. Null if the proposal has not been enacted.',
  ),
  dropped_epoch: type('number.integer | null').describe(
    'The epoch at which the proposal was dropped. A proposal is dropped if it expires or if any of its dependencies expire.',
  ),
  expired_epoch: type('number.integer | null').describe(
    'The epoch at which the proposal expired. Null if the proposal has not expired.',
  ),
  expiration: type('number.integer').describe(
    'The epoch at which this governance action will expire.',
  ),
}).configure({ ref: 'proposal' })

export type Proposal = typeof ProposalSchema.infer

export const ProposalParametersSchema = type({
  id: type('string').describe('Governance Action Identifier (CIP-0129)'),
  tx_hash: type('string').describe(
    'Off-chain metadata of a proposal with a specific transaction hash',
  ),
  cert_index: type('number.integer').describe(
    'Off-chain metadata of a proposal with a specific transaction cert_index',
  ),
  parameters: type({
    'epoch?': type('number.integer | null').describe('Epoch number'),
    min_fee_a: type('number.integer | null').describe(
      'The linear factor for the minimum fee calculation for given epoch',
    ),
    min_fee_b: type('number.integer | null').describe(
      'The constant factor for the minimum fee calculation',
    ),
    max_block_size: type('number.integer | null').describe('Maximum block body size in Bytes'),
    max_tx_size: type('number.integer | null').describe('Maximum transaction size'),
    max_block_header_size: type('number.integer | null').describe('Maximum block header size'),
    key_deposit: type('string | null').describe(
      'The amount of a key registration deposit in Lovelaces',
    ),
    pool_deposit: type('string | null').describe(
      'The amount of a pool registration deposit in Lovelaces',
    ),
    e_max: type('number.integer | null').describe('Epoch bound on pool retirement'),
    n_opt: type('number.integer | null').describe('Desired number of pools'),
    a0: type('number | null').describe('Pool pledge influence'),
    rho: type('number | null').describe('Monetary expansion'),
    tau: type('number | null').describe('Treasury expansion'),
    decentralisation_param: type('number | null').describe(
      'Percentage of blocks produced by federated nodes',
    ),
    extra_entropy: type('string | null').describe('Seed for extra entropy'),
    protocol_major_ver: type('number.integer | null').describe('Accepted protocol major version'),
    protocol_minor_ver: type('number.integer | null').describe('Accepted protocol minor version'),
    min_utxo: type('string | null').describe('Minimum UTXO value'),
    min_pool_cost: type('string | null').describe('Minimum stake cost forced on the pool'),
    cost_models: type('unknown | null').describe(
      'Cost models parameters for Plutus Core scripts in raw list form',
    ),
    price_mem: type('number | null').describe('The per word cost of script memory usage'),
    price_step: type('number | null').describe('The cost of script execution step usage'),
    max_tx_ex_mem: type('string | null').describe(
      'The maximum number of execution memory allowed to be used in a single transaction',
    ),
    max_tx_ex_steps: type('string | null').describe(
      'The maximum number of execution steps allowed to be used in a single transaction',
    ),
    max_block_ex_mem: type('string | null').describe(
      'The maximum number of execution memory allowed to be used in a single block',
    ),
    max_block_ex_steps: type('string | null').describe(
      'The maximum number of execution steps allowed to be used in a single block',
    ),
    max_val_size: type('string | null').describe('The maximum Val size'),
    collateral_percent: type('number.integer | null').describe(
      'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
    ),
    max_collateral_inputs: type('number.integer | null').describe(
      'The maximum number of collateral inputs allowed in a transaction',
    ),
    coins_per_utxo_size: type('string | null').describe(
      'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
    ),
    coins_per_utxo_word: type('string | null').describe(
      'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
    ),
    pvt_motion_no_confidence: type('number | null').describe(
      'Pool Voting threshold for motion of no-confidence. New in 13.2-Conway.',
    ),
    pvt_committee_normal: type('number | null').describe(
      'Pool Voting threshold for new committee/threshold (normal state). New in 13.2-Conway.',
    ),
    pvt_committee_no_confidence: type('number | null').describe(
      'Pool Voting threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
    ),
    pvt_hard_fork_initiation: type('number | null').describe(
      'Pool Voting threshold for hard-fork initiation. New in 13.2-Conway.',
    ),
    dvt_motion_no_confidence: type('number | null').describe(
      'DRep Vote threshold for motion of no-confidence. New in 13.2-Conway.',
    ),
    dvt_committee_normal: type('number | null').describe(
      'DRep Vote threshold for new committee/threshold (normal state). New in 13.2-Conway.',
    ),
    dvt_committee_no_confidence: type('number | null').describe(
      'DRep Vote threshold for new committee/threshold (state of no-confidence). New in 13.2-Conway.',
    ),
    dvt_update_to_constitution: type('number | null').describe(
      'DRep Vote threshold for update to the Constitution. New in 13.2-Conway.',
    ),
    dvt_hard_fork_initiation: type('number | null').describe(
      'DRep Vote threshold for hard-fork initiation. New in 13.2-Conway.',
    ),
    dvt_p_p_network_group: type('number | null').describe(
      'DRep Vote threshold for protocol parameter changes, network group. New in 13.2-Conway.',
    ),
    dvt_p_p_economic_group: type('number | null').describe(
      'DRep Vote threshold for protocol parameter changes, economic group. New in 13.2-Conway.',
    ),
    dvt_p_p_technical_group: type('number | null').describe(
      'DRep Vote threshold for protocol parameter changes, technical group. New in 13.2-Conway.',
    ),
    dvt_p_p_gov_group: type('number | null').describe(
      'DRep Vote threshold for protocol parameter changes, governance group. New in 13.2-Conway.',
    ),
    dvt_treasury_withdrawal: type('number | null').describe(
      'DRep Vote threshold for treasury withdrawal. New in 13.2-Conway.',
    ),
    committee_min_size: type('string | null').describe(
      'Minimal constitutional committee size. New in 13.2-Conway.',
    ),
    committee_max_term_length: type('string | null').describe(
      'Constitutional committee term limits. New in 13.2-Conway.',
    ),
    gov_action_lifetime: type('string | null').describe(
      'Governance action expiration. New in 13.2-Conway.',
    ),
    gov_action_deposit: type('string | null').describe(
      'Governance action deposit. New in 13.2-Conway.',
    ),
    drep_deposit: type('string | null').describe('DRep deposit amount. New in 13.2-Conway.'),
    drep_activity: type('string | null').describe('DRep activity period. New in 13.2-Conway.'),
    pvtpp_security_group: type('number | null').describe(
      'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
    ),
    pvt_p_p_security_group: type('number | null').describe(
      'Pool Voting threshold for security-relevant protocol parameters changes.',
    ),
    min_fee_ref_script_cost_per_byte: 'number | null',
  }),
}).configure({ ref: 'proposal_parameters' })

export type ProposalParameters = typeof ProposalParametersSchema.infer

export const ProposalWithdrawalsSchema = type(
  type({
    stake_address: type('string').describe('Bech32 stake address'),
    amount: type('string').describe('Withdrawal amount in Lovelaces'),
  }),
)
  .array()
  .configure({ ref: 'proposal_withdrawals' })

export type ProposalWithdrawals = typeof ProposalWithdrawalsSchema.infer

export const ProposalVotesSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the voting transaction.'),
    cert_index: type('number.integer').describe(
      'Index of the certificate within the voting transaction.',
    ),
    voter_role: type("'constitutional_committee' | 'drep' | 'spo'").describe(
      'The role of the voter. Can be one of constitutional_committee, drep, spo.',
    ),
    voter: type('string').describe(
      'The actual voter. CIP-129 Bech32 identifier: `drep1...`, `pool1...` or `cc_hot1...`.',
    ),
    vote: type("'yes' | 'no' | 'abstain'").describe('The Vote. Can be one of yes, no, abstain.'),
    counted: type('boolean').describe(
      "Whether the vote counts toward the proposal's tally. Only the voter's latest vote counts, and a DRep vote stops counting if the DRep deregisters while the proposal is still live.",
    ),
  }),
)
  .array()
  .configure({ ref: 'proposal_votes' })

export type ProposalVotes = typeof ProposalVotesSchema.infer

export const ProposalMetadataSchema = type({
  id: type('string').describe('Governance Action Identifier (CIP-0129)'),
  tx_hash: type('string').describe(
    'Off-chain metadata of a proposal with a specific transaction hash',
  ),
  cert_index: type('number.integer').describe(
    'Off-chain metadata of a proposal with a specific transaction cert_index',
  ),
  url: type('string').describe('URL to the proposal metadata'),
  hash: type('string').describe('Hash of the metadata file'),
  json_metadata: type(
    'string | unknown | unknown[] | number.integer | number | boolean | null',
  ).describe('Content of the JSON metadata (validated CIP-108)'),
  bytes: type('string').describe('Content of the metadata (raw)'),
}).configure({ ref: 'proposal_metadata' })

export type ProposalMetadata = typeof ProposalMetadataSchema.infer

export const ProposalMetadataV2Schema = type({
  id: type('string').describe('Governance Action Identifier (CIP-0129)'),
  tx_hash: type('string').describe(
    'Off-chain metadata of a proposal with a specific transaction hash',
  ),
  cert_index: type('number.integer').describe(
    'Off-chain metadata of a proposal with a specific transaction cert_index',
  ),
  url: type('string').describe('URL to the proposal metadata'),
  hash: type('string').describe('Hash of the metadata file'),
  json_metadata: type(
    'string | unknown | unknown[] | number.integer | number | boolean | null',
  ).describe('Content of the JSON metadata (validated CIP-108)'),
  bytes: type('string | null').describe('Content of the metadata (raw)'),
  'error?': type({
    code: type(
      "'HASH_MISMATCH' | 'CONNECTION_ERROR' | 'HTTP_RESPONSE_ERROR' | 'DECODE_ERROR' | 'SIZE_EXCEEDED' | 'UNKNOWN_ERROR'",
    ).describe('Stable machine-readable error code.'),
    message: type('string').describe('Human-readable description of the error.'),
  }).describe('Present when metadata could not be fetched or validated.'),
}).configure({ ref: 'proposal_metadata_v2' })

export type ProposalMetadataV2 = typeof ProposalMetadataV2Schema.infer

export const EpochContentSchema = type({
  epoch: type('number.integer').describe('Epoch number'),
  start_time: type('number.integer').describe('Unix time of the start of the epoch'),
  end_time: type('number.integer').describe('Unix time of the end of the epoch'),
  first_block_time: type('number.integer').describe('Unix time of the first block of the epoch'),
  last_block_time: type('number.integer').describe('Unix time of the last block of the epoch'),
  block_count: type('number.integer').describe('Number of blocks within the epoch'),
  tx_count: type('number.integer').describe('Number of transactions within the epoch'),
  output: type('string').describe('Sum of all the transactions within the epoch in Lovelaces'),
  fees: type('string').describe('Sum of all the fees within the epoch in Lovelaces'),
  active_stake: type('string | null').describe(
    'Sum of all the active stakes within the epoch in Lovelaces',
  ),
}).configure({ ref: 'epoch_content' })

export type EpochContent = typeof EpochContentSchema.infer

export const EpochParamContentSchema = type({
  epoch: type('number.integer').describe('Epoch number'),
  min_fee_a: type('number.integer').describe(
    'The linear factor for the minimum fee calculation for given epoch',
  ),
  min_fee_b: type('number.integer').describe('The constant factor for the minimum fee calculation'),
  max_block_size: type('number.integer').describe('Maximum block body size in Bytes'),
  max_tx_size: type('number.integer').describe('Maximum transaction size'),
  max_block_header_size: type('number.integer').describe('Maximum block header size'),
  key_deposit: type('string').describe('The amount of a key registration deposit in Lovelaces'),
  pool_deposit: type('string').describe('The amount of a pool registration deposit in Lovelaces'),
  e_max: type('number.integer').describe('Epoch bound on pool retirement'),
  n_opt: type('number.integer').describe('Desired number of pools'),
  a0: type('number').describe('Pool pledge influence'),
  rho: type('number').describe('Monetary expansion'),
  tau: type('number').describe('Treasury expansion'),
  decentralisation_param: type('number').describe(
    'Percentage of blocks produced by federated nodes',
  ),
  extra_entropy: type('string | null').describe('Seed for extra entropy'),
  protocol_major_ver: type('number.integer').describe('Accepted protocol major version'),
  protocol_minor_ver: type('number.integer').describe('Accepted protocol minor version'),
  min_utxo: type('string').describe(
    'Minimum UTXO value. Use `coins_per_utxo_size` for Alonzo and later eras',
  ),
  min_pool_cost: type('string').describe('Minimum stake cost forced on the pool'),
  nonce: type('string').describe('Epoch number only used once'),
  cost_models: type('unknown | null').describe(
    'Cost models parameters for Plutus Core scripts. Deprecated, use `cost_models_raw` instead.',
  ),
  'cost_models_raw?': type('unknown | null').describe(
    'Cost models parameters for Plutus Core scripts in raw list form',
  ),
  price_mem: type('number | null').describe('The per word cost of script memory usage'),
  price_step: type('number | null').describe('The cost of script execution step usage'),
  max_tx_ex_mem: type('string | null').describe(
    'The maximum number of execution memory allowed to be used in a single transaction',
  ),
  max_tx_ex_steps: type('string | null').describe(
    'The maximum number of execution steps allowed to be used in a single transaction',
  ),
  max_block_ex_mem: type('string | null').describe(
    'The maximum number of execution memory allowed to be used in a single block',
  ),
  max_block_ex_steps: type('string | null').describe(
    'The maximum number of execution steps allowed to be used in a single block',
  ),
  max_val_size: type('string | null').describe('The maximum Val size'),
  collateral_percent: type('number.integer | null').describe(
    'The percentage of the transactions fee which must be provided as collateral when including non-native scripts',
  ),
  max_collateral_inputs: type('number.integer | null').describe(
    'The maximum number of collateral inputs allowed in a transaction',
  ),
  coins_per_utxo_size: type('string | null').describe(
    'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
  ),
  coins_per_utxo_word: type('string | null').describe(
    'Cost per UTxO word for Alonzo. Cost per UTxO byte for Babbage and later.',
  ),
  pvt_motion_no_confidence: type('number | null').describe(
    'Pool Voting threshold for motion of no-confidence.',
  ),
  pvt_committee_normal: type('number | null').describe(
    'Pool Voting threshold for new committee/threshold (normal state).',
  ),
  pvt_committee_no_confidence: type('number | null').describe(
    'Pool Voting threshold for new committee/threshold (state of no-confidence).',
  ),
  pvt_hard_fork_initiation: type('number | null').describe(
    'Pool Voting threshold for hard-fork initiation.',
  ),
  dvt_motion_no_confidence: type('number | null').describe(
    'DRep Vote threshold for motion of no-confidence.',
  ),
  dvt_committee_normal: type('number | null').describe(
    'DRep Vote threshold for new committee/threshold (normal state).',
  ),
  dvt_committee_no_confidence: type('number | null').describe(
    'DRep Vote threshold for new committee/threshold (state of no-confidence).',
  ),
  dvt_update_to_constitution: type('number | null').describe(
    'DRep Vote threshold for update to the Constitution.',
  ),
  dvt_hard_fork_initiation: type('number | null').describe(
    'DRep Vote threshold for hard-fork initiation.',
  ),
  dvt_p_p_network_group: type('number | null').describe(
    'DRep Vote threshold for protocol parameter changes, network group.',
  ),
  dvt_p_p_economic_group: type('number | null').describe(
    'DRep Vote threshold for protocol parameter changes, economic group.',
  ),
  dvt_p_p_technical_group: type('number | null').describe(
    'DRep Vote threshold for protocol parameter changes, technical group.',
  ),
  dvt_p_p_gov_group: type('number | null').describe(
    'DRep Vote threshold for protocol parameter changes, governance group.',
  ),
  dvt_treasury_withdrawal: type('number | null').describe(
    'DRep Vote threshold for treasury withdrawal.',
  ),
  committee_min_size: type('string | null').describe('Minimal constitutional committee size.'),
  committee_max_term_length: type('string | null').describe(
    'Constitutional committee term limits.',
  ),
  gov_action_lifetime: type('string | null').describe('Governance action expiration.'),
  gov_action_deposit: type('string | null').describe('Governance action deposit.'),
  drep_deposit: type('string | null').describe('DRep deposit amount.'),
  drep_activity: type('string | null').describe('DRep activity period.'),
  pvtpp_security_group: type('number | null').describe(
    'Pool Voting threshold for security-relevant protocol parameters changes. Renamed to pvt_p_p_security_group.',
  ),
  pvt_p_p_security_group: type('number | null').describe(
    'Pool Voting threshold for security-relevant protocol parameters changes.',
  ),
  min_fee_ref_script_cost_per_byte: 'number | null',
}).configure({ ref: 'epoch_param_content' })

export type EpochParamContent = typeof EpochParamContentSchema.infer

export const EpochContentArraySchema = type(EpochContentSchema)
  .array()
  .configure({ ref: 'epoch_content_array' })

export type EpochContentArray = typeof EpochContentArraySchema.infer

export const EpochStakeContentSchema = type(
  type({
    stake_address: type('string').describe('Stake address'),
    pool_id: type('string').describe('Bech32 prefix of the pool delegated to'),
    amount: type('string').describe('Amount of active delegated stake in Lovelaces'),
  }),
)
  .array()
  .configure({ ref: 'epoch_stake_content' })

export type EpochStakeContent = typeof EpochStakeContentSchema.infer

export const EpochStakePoolContentSchema = type(
  type({
    stake_address: type('string').describe('Stake address'),
    amount: type('string').describe('Amount of active delegated stake in Lovelaces'),
  }),
)
  .array()
  .configure({ ref: 'epoch_stake_pool_content' })

export type EpochStakePoolContent = typeof EpochStakePoolContentSchema.infer

export const EpochBlockContentSchema = type(type('string').describe('Hash of the block'))
  .array()
  .configure({ ref: 'epoch_block_content' })

export type EpochBlockContent = typeof EpochBlockContentSchema.infer

export const TxContentSchema = type({
  hash: type('string').describe('Transaction hash'),
  block: type('string').describe('Block hash'),
  block_height: type('number.integer').describe('Block number'),
  block_time: type('number.integer').describe('Block creation time in UNIX time'),
  slot: type('number.integer').describe('Slot number'),
  index: type('number.integer').describe('Transaction index within the block'),
  output_amount: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset'),
  ).array(),
  fees: type('string').describe('Fees of the transaction in Lovelaces'),
  deposit: type('string').describe('Deposit within the transaction in Lovelaces'),
  size: type('number.integer').describe('Size of the transaction in Bytes'),
  invalid_before: type('string | null').describe(
    'Left (included) endpoint of the timelock validity intervals',
  ),
  invalid_hereafter: type('string | null').describe(
    'Right (excluded) endpoint of the timelock validity intervals',
  ),
  utxo_count: type('number.integer').describe('Count of UTXOs within the transaction'),
  withdrawal_count: type('number.integer').describe(
    'Count of the withdrawals within the transaction',
  ),
  mir_cert_count: type('number.integer').describe(
    'Count of the MIR certificates within the transaction',
  ),
  delegation_count: type('number.integer').describe(
    'Count of the delegations within the transaction',
  ),
  stake_cert_count: type('number.integer').describe(
    'Count of the stake keys (de)registration within the transaction',
  ),
  pool_update_count: type('number.integer').describe(
    'Count of the stake pool registration and update certificates within the transaction',
  ),
  pool_retire_count: type('number.integer').describe(
    'Count of the stake pool retirement certificates within the transaction',
  ),
  asset_mint_or_burn_count: type('number.integer').describe(
    'Count of asset mints and burns within the transaction',
  ),
  redeemer_count: type('number.integer').describe('Count of redeemers within the transaction'),
  valid_contract: type('boolean').describe('True if contract script passed validation'),
  treasury_donation: type('string').describe('Treasury donation in Lovelaces'),
}).configure({ ref: 'tx_content' })

export type TxContent = typeof TxContentSchema.infer

export const TxContentUtxoSchema = type({
  hash: type('string').describe('Transaction hash'),
  inputs: type(
    type({
      address: type('string').describe('Input address'),
      amount: type(
        type({
          unit: type('string').describe('The unit of the value'),
          quantity: type('string').describe('The quantity of the unit'),
        }).describe('The sum of all the UTXO per asset'),
      ).array(),
      tx_hash: type('string').describe('Hash of the UTXO transaction'),
      output_index: type('number.integer').describe('UTXO index in the transaction'),
      data_hash: type('string | null').describe('The hash of the transaction output datum'),
      inline_datum: type('string | null').describe('CBOR encoded inline datum'),
      reference_script_hash: type('string | null').describe(
        'The hash of the reference script of the input',
      ),
      collateral: type('boolean').describe(
        'Whether the input is a collateral consumed on script validation failure',
      ),
      'reference?': type('boolean').describe('Whether the input is a reference transaction input'),
    }),
  ).array(),
  outputs: type(
    type({
      address: type('string').describe('Output address'),
      amount: type(
        type({
          unit: type('string').describe('The unit of the value'),
          quantity: type('string').describe('The quantity of the unit'),
        }).describe('The sum of all the UTXO per asset'),
      ).array(),
      output_index: type('number.integer').describe('UTXO index in the transaction'),
      data_hash: type('string | null').describe('The hash of the transaction output datum'),
      inline_datum: type('string | null').describe('CBOR encoded inline datum'),
      collateral: type('boolean').describe('Whether the output is a collateral output'),
      reference_script_hash: type('string | null').describe(
        'The hash of the reference script of the output',
      ),
      'consumed_by_tx?': type('string | null').describe(
        'Transaction hash that consumed the UTXO or null for unconsumed UTXOs. Always null for collateral outputs.',
      ),
    }),
  ).array(),
}).configure({ ref: 'tx_content_utxo' })

export type TxContentUtxo = typeof TxContentUtxoSchema.infer

export const TxContentStakeAddrSchema = type(
  type({
    cert_index: type('number.integer').describe('Index of the certificate within the transaction'),
    address: type('string').describe('Delegation stake address'),
    registration: type('boolean').describe('Registration boolean, false if deregistration'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_stake_addr' })

export type TxContentStakeAddr = typeof TxContentStakeAddrSchema.infer

export const TxContentDelegationsSchema = type(
  type({
    index: type('number.integer').describe('Index of the certificate within the transaction'),
    cert_index: type('number.integer').describe('Index of the certificate within the transaction'),
    address: type('string').describe('Bech32 delegation stake address'),
    pool_id: type('string').describe('Bech32 ID of delegated stake pool'),
    active_epoch: type('number.integer').describe('Epoch in which the delegation becomes active'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_delegations' })

export type TxContentDelegations = typeof TxContentDelegationsSchema.infer

export const TxContentWithdrawalsSchema = type(
  type({
    address: type('string').describe('Bech32 withdrawal address'),
    amount: type('string').describe('Withdrawal amount in Lovelaces'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_withdrawals' })

export type TxContentWithdrawals = typeof TxContentWithdrawalsSchema.infer

export const TxContentMirsSchema = type(
  type({
    pot: type("'reserve' | 'treasury'").describe('Source of MIR funds'),
    cert_index: type('number.integer').describe('Index of the certificate within the transaction'),
    address: type('string').describe('Bech32 stake address'),
    amount: type('string').describe('MIR amount in Lovelaces'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_mirs' })

export type TxContentMirs = typeof TxContentMirsSchema.infer

export const TxContentPoolCertsSchema = type(
  type({
    cert_index: type('number.integer').describe('Index of the certificate within the transaction'),
    pool_id: type('string').describe('Bech32 encoded pool ID'),
    vrf_key: type('string').describe('VRF key hash'),
    pledge: type('string').describe('Stake pool certificate pledge in Lovelaces'),
    margin_cost: type('number').describe('Margin tax cost of the stake pool'),
    fixed_cost: type('string').describe('Fixed tax cost of the stake pool in Lovelaces'),
    reward_account: type('string').describe('Bech32 reward account of the stake pool'),
    owners: type(type('string').describe('Bech32 accounts of the pool owners')).array(),
    metadata: type(
      type({
        url: type('string | null').describe('URL to the stake pool metadata'),
        hash: type('string | null').describe('Hash of the metadata file'),
        ticker: type('string | null').describe('Ticker of the stake pool'),
        name: type('string | null').describe('Name of the stake pool'),
        description: type('string | null').describe('Description of the stake pool'),
        homepage: type('string | null').describe('Home page of the stake pool'),
      }),
    ).or('null'),
    relays: type(
      type({
        ipv4: type('string | null').describe('IPv4 address of the relay'),
        ipv6: type('string | null').describe('IPv6 address of the relay'),
        dns: type('string | null').describe('DNS name of the relay'),
        dns_srv: type('string | null').describe('DNS SRV entry of the relay'),
        port: type('number.integer').describe('Network port of the relay'),
      }),
    ).array(),
    active_epoch: type('number.integer').describe('Epoch in which the update becomes active'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_pool_certs' })

export type TxContentPoolCerts = typeof TxContentPoolCertsSchema.infer

export const TxContentPoolRetiresSchema = type(
  type({
    cert_index: type('number.integer').describe('Index of the certificate within the transaction'),
    pool_id: type('string').describe('Bech32 stake pool ID'),
    retiring_epoch: type('number.integer').describe('Epoch in which the pool becomes retired'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_pool_retires' })

export type TxContentPoolRetires = typeof TxContentPoolRetiresSchema.infer

export const TxContentMetadataSchema = type(
  type({
    label: type('string').describe('Metadata label'),
    json_metadata: type('string | unknown').describe('Content of the metadata'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_metadata' })

export type TxContentMetadata = typeof TxContentMetadataSchema.infer

export const TxContentMetadataCborSchema = type(
  type({
    label: type('string').describe('Metadata label'),
    cbor_metadata: type('string | null').describe('Content of the CBOR metadata'),
    metadata: type('string | null').describe('Content of the CBOR metadata in hex'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_metadata_cbor' })

export type TxContentMetadataCbor = typeof TxContentMetadataCborSchema.infer

export const TxContentRedeemersSchema = type(
  type({
    tx_index: type('number.integer').describe('Index of the redeemer within the transaction'),
    purpose: type("'spend' | 'mint' | 'cert' | 'reward' | 'vote' | 'propose'").describe(
      'Validation purpose',
    ),
    script_hash: type('string').describe('Script hash'),
    redeemer_data_hash: type('string').describe('Redeemer data hash'),
    datum_hash: type('string').describe('Datum hash'),
    unit_mem: type('string').describe('The budget in Memory to run a script'),
    unit_steps: type('string').describe('The budget in CPU steps to run a script'),
    fee: type('string').describe('The fee consumed to run the script'),
  }),
)
  .array()
  .configure({ ref: 'tx_content_redeemers' })

export type TxContentRedeemers = typeof TxContentRedeemersSchema.infer

export const TxContentRequiredSignersSchema = type(
  type({ witness_hash: type('string').describe('Hash of the witness') }),
)
  .array()
  .configure({ ref: 'tx_content_required_signers' })

export type TxContentRequiredSigners = typeof TxContentRequiredSignersSchema.infer

export const TxContentCborSchema = type({
  cbor: type('string').describe('CBOR serialized transaction'),
}).configure({ ref: 'tx_content_cbor' })

export type TxContentCbor = typeof TxContentCborSchema.infer

export const AccountContentSchema = type({
  stake_address: type('string').describe('Bech32 stake address'),
  active: type('boolean').describe(
    'Delegation state of the account. **Note:** For registration state, use the `registered` field instead.',
  ),
  registered: type('boolean').describe('Registration state of an account'),
  active_epoch: type('number.integer | null').describe(
    'Epoch of the most recent action - registration or deregistration',
  ),
  controlled_amount: type('string').describe('Balance of the account in Lovelaces'),
  rewards_sum: type('string').describe('Sum of all rewards for the account in the Lovelaces'),
  withdrawals_sum: type('string').describe(
    'Sum of all the withdrawals for the account in Lovelaces',
  ),
  reserves_sum: type('string').describe(
    'Sum of all  funds from reserves for the account in the Lovelaces',
  ),
  treasury_sum: type('string').describe(
    'Sum of all funds from treasury for the account in the Lovelaces',
  ),
  withdrawable_amount: type('string').describe(
    "Sum of available rewards that haven't been withdrawn yet for the account in the Lovelaces",
  ),
  pool_id: type('string | null').describe('Bech32 pool ID to which this account is delegated'),
  drep_id: type('string | null').describe('Bech32 drep ID to which this account is delegated'),
}).configure({ ref: 'account_content' })

export type AccountContent = typeof AccountContentSchema.infer

export const AccountRewardContentSchema = type(
  type({
    epoch: type('number.integer').describe('Epoch of the associated reward'),
    amount: type('string').describe('Rewards for given epoch in Lovelaces'),
    pool_id: type('string').describe('Bech32 pool ID being delegated to'),
    type: type("'leader' | 'member' | 'pool_deposit_refund'").describe('Type of the reward'),
  }),
)
  .array()
  .configure({ ref: 'account_reward_content' })

export type AccountRewardContent = typeof AccountRewardContentSchema.infer

export const AccountHistoryContentSchema = type(
  type({
    active_epoch: type('number.integer').describe('Epoch in which the stake was active'),
    amount: type('string').describe('Stake amount in Lovelaces'),
    pool_id: type('string').describe('Bech32 ID of pool being delegated to'),
  }),
)
  .array()
  .configure({ ref: 'account_history_content' })

export type AccountHistoryContent = typeof AccountHistoryContentSchema.infer

export const AccountDelegationContentSchema = type(
  type({
    active_epoch: type('number.integer').describe('Epoch in which the delegation becomes active'),
    tx_hash: type('string').describe('Hash of the transaction containing the delegation'),
    amount: type('string').describe('Rewards for given epoch in Lovelaces'),
    pool_id: type('string').describe('Bech32 ID of pool being delegated to'),
    tx_slot: type('number.integer').describe('Slot of the transaction containing the delegation'),
    block_time: type('number.integer').describe(
      'Block creation time in UNIX time of the transaction containing the delegation',
    ),
    block_height: type('number.integer').describe(
      'Block height of the transaction containing the delegation',
    ),
  }),
)
  .array()
  .configure({ ref: 'account_delegation_content' })

export type AccountDelegationContent = typeof AccountDelegationContentSchema.infer

export const AccountRegistrationContentSchema = type(
  type({
    tx_hash: type('string').describe(
      'Hash of the transaction containing the (de)registration certificate',
    ),
    action: type("'registered' | 'deregistered'").describe('Action in the certificate'),
    deposit: type('string | null').describe(
      'Deposit in Lovelaces paid at this registration. `null` on `deregistered` rows.',
    ),
    tx_slot: type('number.integer').describe(
      'Slot of the transaction containing the (de)registration certificate',
    ),
    block_time: type('number.integer').describe(
      'Block creation time in UNIX time of the transaction containing the (de)registration certificate',
    ),
    block_height: type('number.integer').describe(
      'Block height of the transaction containing the (de)registration certificate',
    ),
  }),
)
  .array()
  .configure({ ref: 'account_registration_content' })

export type AccountRegistrationContent = typeof AccountRegistrationContentSchema.infer

export const AccountWithdrawalContentSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction containing the withdrawal'),
    amount: type('string').describe('Withdrawal amount in Lovelaces'),
    tx_slot: type('number.integer').describe('Slot of the transaction containing the withdrawal'),
    block_time: type('number.integer').describe(
      'Block creation time in UNIX time of the transaction containing the withdrawal',
    ),
    block_height: type('number.integer').describe(
      'Block height of the transaction containing the withdrawal',
    ),
  }),
)
  .array()
  .configure({ ref: 'account_withdrawal_content' })

export type AccountWithdrawalContent = typeof AccountWithdrawalContentSchema.infer

export const AccountMirContentSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction containing the MIR'),
    amount: type('string').describe('MIR amount in Lovelaces'),
    tx_slot: type('number.integer').describe('Slot of the transaction containing the MIR'),
    block_time: type('number.integer').describe(
      'Block creation time in UNIX time of the transaction containing the MIR',
    ),
    block_height: type('number.integer').describe(
      'Block height of the transaction containing the MIR',
    ),
  }),
)
  .array()
  .configure({ ref: 'account_mir_content' })

export type AccountMirContent = typeof AccountMirContentSchema.infer

export const AccountAddressesContentSchema = type(
  type({ address: type('string').describe('Address associated with the stake key') }),
)
  .array()
  .configure({ ref: 'account_addresses_content' })

export type AccountAddressesContent = typeof AccountAddressesContentSchema.infer

export const AccountAddressesAssetsSchema = type(
  type({
    unit: type('string').describe('The unit of the value'),
    quantity: type('string').describe('The quantity of the unit'),
  }).describe('The sum of all assets of all addresses associated with a given account'),
)
  .array()
  .configure({ ref: 'account_addresses_assets' })

export type AccountAddressesAssets = typeof AccountAddressesAssetsSchema.infer

export const AccountAddressesTotalSchema = type({
  stake_address: type('string').describe('Bech32 encoded stake address'),
  received_sum: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset for all addresses associated with the account'),
  ).array(),
  sent_sum: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset for all addresses associated with the account'),
  ).array(),
  tx_count: type('number.integer').describe(
    'Count of all transactions for all addresses associated with the account',
  ),
}).configure({ ref: 'account_addresses_total' })

export type AccountAddressesTotal = typeof AccountAddressesTotalSchema.infer

export const AccountUtxoContentSchema = type(
  type({
    address: type('string').describe('Bech32 encoded addresses'),
    tx_hash: type('string').describe('Transaction hash of the UTXO'),
    tx_index: type('number.integer').describe('UTXO index in the transaction'),
    output_index: type('number.integer').describe('UTXO index in the transaction'),
    amount: type(
      type({
        unit: type('string').describe('The unit of the value'),
        quantity: type('string').describe('The quantity of the unit'),
      }).describe('The sum of all the UTXO per asset'),
    ).array(),
    block: type('string').describe('Block hash of the UTXO'),
    data_hash: type('string | null').describe('The hash of the transaction output datum'),
    inline_datum: type('string | null').describe('CBOR encoded inline datum'),
    reference_script_hash: type('string | null').describe(
      'The hash of the reference script of the output',
    ),
  }),
)
  .array()
  .configure({ ref: 'account_utxo_content' })

export type AccountUtxoContent = typeof AccountUtxoContentSchema.infer

export const AccountTransactionsContentSchema = type(
  type({
    address: type('string').describe('Bech32 address'),
    tx_hash: type('string').describe('Hash of the transaction'),
    tx_index: type('number.integer').describe('Transaction index within the block'),
    block_height: type('number.integer').describe('Block height'),
    block_time: type('number.integer').describe('Block creation time in UNIX time'),
  }),
)
  .array()
  .configure({ ref: 'account_transactions_content' })

export type AccountTransactionsContent = typeof AccountTransactionsContentSchema.infer

export const MempoolContentSchema = type(
  type({ tx_hash: type('string').describe('Hash of the transaction') }),
)
  .array()
  .configure({ ref: 'mempool_content' })

export type MempoolContent = typeof MempoolContentSchema.infer

export const MempoolTxContentSchema = type({
  tx: type({
    hash: type('string').describe('Transaction hash'),
    output_amount: type(
      type({
        unit: type('string').describe('The unit of the value'),
        quantity: type('string').describe('The quantity of the unit'),
      }).describe('The sum of all the UTXO per asset'),
    ).array(),
    fees: type('string').describe('Fees of the transaction in Lovelaces'),
    deposit: type('string').describe('Deposit within the transaction in Lovelaces'),
    size: type('number.integer').describe('Size of the transaction in Bytes'),
    invalid_before: type('string | null').describe(
      'Left (included) endpoint of the timelock validity intervals',
    ),
    invalid_hereafter: type('string | null').describe(
      'Right (excluded) endpoint of the timelock validity intervals',
    ),
    utxo_count: type('number.integer').describe('Count of UTXOs within the transaction'),
    withdrawal_count: type('number.integer').describe(
      'Count of the withdrawals within the transaction',
    ),
    mir_cert_count: type('number.integer').describe(
      'Count of the MIR certificates within the transaction',
    ),
    delegation_count: type('number.integer').describe(
      'Count of the delegations within the transaction',
    ),
    stake_cert_count: type('number.integer').describe(
      'Count of the stake keys (de)registration within the transaction',
    ),
    pool_update_count: type('number.integer').describe(
      'Count of the stake pool registration and update certificates within the transaction',
    ),
    pool_retire_count: type('number.integer').describe(
      'Count of the stake pool retirement certificates within the transaction',
    ),
    asset_mint_or_burn_count: type('number.integer').describe(
      'Count of asset mints and burns within the transaction',
    ),
    redeemer_count: type('number.integer').describe('Count of redeemers within the transaction'),
    valid_contract: type('boolean').describe('True if contract script passed validation'),
  }),
  inputs: type(
    type({
      'address?': type('string').describe('Input address'),
      tx_hash: type('string').describe('Hash of the UTXO transaction'),
      output_index: type('number.integer').describe('UTXO index in the transaction'),
      collateral: type('boolean').describe(
        'Whether the input is a collateral consumed on script validation failure',
      ),
      'reference?': type('boolean').describe('Whether the input is a reference transaction input'),
    }),
  ).array(),
  outputs: type(
    type({
      address: type('string').describe('Output address'),
      amount: type(
        type({
          unit: type('string').describe('The unit of the value'),
          quantity: type('string').describe('The quantity of the unit'),
        }).describe('The sum of all the UTXO per asset'),
      ).array(),
      output_index: type('number.integer').describe('UTXO index in the transaction'),
      data_hash: type('string | null').describe('The hash of the transaction output datum'),
      inline_datum: type('string | null').describe('CBOR encoded inline datum'),
      collateral: type('boolean').describe('Whether the output is a collateral output'),
      reference_script_hash: type('string | null').describe(
        'The hash of the reference script of the output',
      ),
    }),
  ).array(),
  'redeemers?': type(
    type({
      tx_index: type('number.integer').describe('Index of the redeemer within the transaction'),
      purpose: type("'spend' | 'mint' | 'cert' | 'reward' | 'vote' | 'propose'").describe(
        'Validation purpose',
      ),
      unit_mem: type('string').describe('The budget in Memory to run a script'),
      unit_steps: type('string').describe('The budget in CPU steps to run a script'),
    }),
  ).array(),
}).configure({ ref: 'mempool_tx_content' })

export type MempoolTxContent = typeof MempoolTxContentSchema.infer

export const MempoolAddressesContentSchema = type(
  type({ tx_hash: type('string').describe('Hash of the transaction') }),
)
  .array()
  .configure({ ref: 'mempool_addresses_content' })

export type MempoolAddressesContent = typeof MempoolAddressesContentSchema.infer

export const TxMetadataLabelsSchema = type(
  type({
    label: type('string').describe('Metadata label'),
    cip10: type('string | null').describe('CIP10 defined description'),
    count: type('string').describe('The count of metadata entries with a specific label'),
  }),
)
  .array()
  .configure({ ref: 'tx_metadata_labels' })

export type TxMetadataLabels = typeof TxMetadataLabelsSchema.infer

export const TxMetadataLabelJsonSchema = type(
  type({
    tx_hash: type('string').describe('Transaction hash that contains the specific metadata'),
    json_metadata: type(
      'string | unknown | unknown[] | number.integer | number | boolean | null',
    ).describe('Content of the JSON metadata'),
  }),
)
  .array()
  .configure({ ref: 'tx_metadata_label_json' })

export type TxMetadataLabelJson = typeof TxMetadataLabelJsonSchema.infer

export const TxMetadataLabelCborSchema = type(
  type({
    tx_hash: type('string').describe('Transaction hash that contains the specific metadata'),
    cbor_metadata: type('string | null').describe('Content of the CBOR metadata'),
    metadata: type('string | null').describe('Content of the CBOR metadata in hex'),
  }),
)
  .array()
  .configure({ ref: 'tx_metadata_label_cbor' })

export type TxMetadataLabelCbor = typeof TxMetadataLabelCborSchema.infer

export const AddressContentSchema = type({
  address: type('string').describe('Bech32 encoded addresses'),
  amount: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset'),
  ).array(),
  stake_address: type('string | null').describe('Stake address that controls the key'),
  type: type("'byron' | 'shelley'").describe('Address era'),
  script: type('boolean').describe('True if this is a script address'),
}).configure({ ref: 'address_content' })

export type AddressContent = typeof AddressContentSchema.infer

export const AddressContentExtendedSchema = type({
  address: type('string').describe('Bech32 encoded addresses'),
  amount: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
      decimals: type('number.integer | null').describe(
        'Number of decimal places of the asset unit. Primary data source is CIP68 reference NFT with a fallback to off-chain metadata.',
      ),
      has_nft_onchain_metadata: type('boolean').describe(
        'True if the latest minting transaction includes metadata (best-effort)',
      ),
    }).describe('The sum of all the UTXO per asset'),
  ).array(),
  stake_address: type('string | null').describe('Stake address that controls the key'),
  type: type("'byron' | 'shelley'").describe('Address era'),
  script: type('boolean').describe('True if this is a script address'),
}).configure({ ref: 'address_content_extended' })

export type AddressContentExtended = typeof AddressContentExtendedSchema.infer

export const AddressContentTotalSchema = type({
  address: type('string').describe('Bech32 encoded address'),
  received_sum: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset'),
  ).array(),
  sent_sum: type(
    type({
      unit: type('string').describe('The unit of the value'),
      quantity: type('string').describe('The quantity of the unit'),
    }).describe('The sum of all the UTXO per asset'),
  ).array(),
  tx_count: type('number.integer').describe('Count of all transactions on the address'),
}).configure({ ref: 'address_content_total' })

export type AddressContentTotal = typeof AddressContentTotalSchema.infer

export const AddressUtxoContentSchema = type(
  type({
    address: type('string').describe(
      'Bech32 encoded addresses - useful when querying by payment_cred',
    ),
    tx_hash: type('string').describe('Transaction hash of the UTXO'),
    tx_index: type('number.integer').describe('UTXO index in the transaction'),
    output_index: type('number.integer').describe('UTXO index in the transaction'),
    amount: type(
      type({
        unit: type('string').describe('The unit of the value'),
        quantity: type('string').describe('The quantity of the unit'),
      }).describe('The sum of all the UTXO per asset'),
    ).array(),
    block: type('string').describe('Block hash of the UTXO'),
    data_hash: type('string | null').describe('The hash of the transaction output datum'),
    inline_datum: type('string | null').describe('CBOR encoded inline datum'),
    reference_script_hash: type('string | null').describe(
      'The hash of the reference script of the output',
    ),
  }),
)
  .array()
  .configure({ ref: 'address_utxo_content' })

export type AddressUtxoContent = typeof AddressUtxoContentSchema.infer

export const AddressTxsContentSchema = type(type('string').describe('Hash of the transaction'))
  .array()
  .configure({ ref: 'address_txs_content' })

export type AddressTxsContent = typeof AddressTxsContentSchema.infer

export const AddressTransactionsContentSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction'),
    tx_index: type('number.integer').describe('Transaction index within the block'),
    block_height: type('number.integer').describe('Block height'),
    block_time: type('number.integer').describe('Block creation time in UNIX time'),
  }),
)
  .array()
  .configure({ ref: 'address_transactions_content' })

export type AddressTransactionsContent = typeof AddressTransactionsContentSchema.infer

export const PoolListSchema = type(type('string').describe('Bech32 encoded pool ID'))
  .array()
  .configure({ ref: 'pool_list' })

export type PoolList = typeof PoolListSchema.infer

export const PoolListExtendedSchema = type(
  type({
    pool_id: type('string').describe('Bech32 encoded pool ID'),
    hex: type('string').describe('Hexadecimal pool ID.'),
    active_stake: type('string').describe('Active delegated amount'),
    live_stake: type('string').describe('Currently delegated amount'),
    live_saturation: 'number',
    blocks_minted: type('number.integer').describe('Total minted blocks'),
    declared_pledge: type('string').describe('Stake pool certificate pledge'),
    margin_cost: type('number').describe('Margin tax cost of the stake pool'),
    fixed_cost: type('string').describe('Fixed tax cost of the stake pool'),
    metadata: type(
      type({
        url: type('string | null').describe('URL to the stake pool metadata'),
        hash: type('string | null').describe('Hash of the metadata file'),
        'error?': type({
          code: type(
            "'HASH_MISMATCH' | 'CONNECTION_ERROR' | 'HTTP_RESPONSE_ERROR' | 'DECODE_ERROR' | 'SIZE_EXCEEDED' | 'UNKNOWN_ERROR'",
          ).describe('Stable machine-readable error code.'),
          message: type('string').describe('Human-readable description of the error.'),
        }).describe('Present when metadata could not be fetched or validated.'),
        ticker: type('string | null').describe('Ticker of the stake pool'),
        name: type('string | null').describe('Name of the stake pool'),
        description: type('string | null').describe('Description of the stake pool'),
        homepage: type('string | null').describe('Home page of the stake pool'),
      }),
    ).or('null'),
  }),
)
  .array()
  .configure({ ref: 'pool_list_extended' })

export type PoolListExtended = typeof PoolListExtendedSchema.infer

export const PoolListRetireSchema = type(
  type({
    pool_id: type('string').describe('Bech32 encoded pool ID'),
    epoch: type('number.integer').describe('Retirement epoch number'),
  }),
)
  .array()
  .configure({ ref: 'pool_list_retire' })

export type PoolListRetire = typeof PoolListRetireSchema.infer

export const PoolSchema = type({
  pool_id: type('string').describe('Bech32 pool ID'),
  hex: type('string').describe('Hexadecimal pool ID.'),
  vrf_key: type('string').describe('VRF key hash'),
  blocks_minted: type('number.integer').describe('Total minted blocks'),
  blocks_epoch: type('number.integer').describe('Number of blocks minted in the current epoch'),
  live_stake: 'string',
  live_size: 'number',
  live_saturation: 'number',
  live_delegators: 'number',
  active_stake: 'string',
  active_size: 'number',
  declared_pledge: type('string').describe('Stake pool certificate pledge'),
  live_pledge: type('string').describe('Stake pool current pledge'),
  margin_cost: type('number').describe('Margin tax cost of the stake pool'),
  fixed_cost: type('string').describe('Fixed tax cost of the stake pool'),
  reward_account: type('string').describe('Bech32 reward account of the stake pool'),
  owners: type(type('string').describe('Bech32 accounts of the pool owners')).array(),
  registration: type(
    type('string').describe('Hash of the transaction including registration'),
  ).array(),
  retirement: type(type('string').describe('Hash of the transaction including retirement')).array(),
  calidus_key: type(
    type({
      id: type('string').describe(
        'A Bech32-encoded identifier derived from the calidus public key',
      ),
      pub_key: type('string').describe(
        'The raw hexadecimal-encoded calidus public key used for verification purposes',
      ),
      nonce: type('number.integer').describe(
        'A unique number used once to prevent replay attacks and ensure the uniqueness of the key registration',
      ),
      tx_hash: type('string').describe(
        'The transaction hash that submitted the Calidus key registration',
      ),
      block_height: type('number.integer').describe(
        'The block height at which this key registration was recorded',
      ),
      block_time: type('number.integer').describe('Block time of the key registration'),
      epoch: type('number.integer').describe('Epoch number of the key registration'),
    }),
  )
    .or('null')
    .describe('Last valid Calidus key for the pool'),
}).configure({ ref: 'pool' })

export type Pool = typeof PoolSchema.infer

export const PoolHistorySchema = type(
  type({
    epoch: type('number.integer').describe('Epoch number'),
    blocks: type('number.integer').describe('Number of blocks created by pool'),
    active_stake: type('string').describe(
      'Active (Snapshot of live stake 2 epochs ago) stake in Lovelaces',
    ),
    active_size: type('number').describe(
      'Pool size (percentage) of overall active stake at that epoch',
    ),
    delegators_count: type('number.integer').describe('Number of delegators for epoch'),
    rewards: type('string').describe('Total rewards received before distribution to delegators'),
    fees: type('string').describe('Pool operator rewards'),
  }),
)
  .array()
  .configure({ ref: 'pool_history' })

export type PoolHistory = typeof PoolHistorySchema.infer

export const PoolMetadataSchema = type({
  pool_id: type('string').describe('Bech32 pool ID'),
  hex: type('string').describe('Hexadecimal pool ID'),
  url: type('string | null').describe('URL to the stake pool metadata'),
  hash: type('string | null').describe('Hash of the metadata file'),
  'error?': type({
    code: type(
      "'HASH_MISMATCH' | 'CONNECTION_ERROR' | 'HTTP_RESPONSE_ERROR' | 'DECODE_ERROR' | 'SIZE_EXCEEDED' | 'UNKNOWN_ERROR'",
    ).describe('Stable machine-readable error code.'),
    message: type('string').describe('Human-readable description of the error.'),
  }).describe('Present when metadata could not be fetched or validated.'),
  ticker: type('string | null').describe('Ticker of the stake pool'),
  name: type('string | null').describe('Name of the stake pool'),
  description: type('string | null').describe('Description of the stake pool'),
  homepage: type('string | null').describe('Home page of the stake pool'),
}).configure({ ref: 'pool_metadata' })

export type PoolMetadata = typeof PoolMetadataSchema.infer

export const EmptyObjectSchema = type({}).configure({ ref: 'empty_object' })

export type EmptyObject = typeof EmptyObjectSchema.infer

export const PoolRelaysSchema = type(
  type({
    ipv4: type('string | null').describe('IPv4 address of the relay'),
    ipv6: type('string | null').describe('IPv6 address of the relay'),
    dns: type('string | null').describe('DNS name of the relay'),
    dns_srv: type('string | null').describe('DNS SRV entry of the relay'),
    port: type('number.integer').describe('Network port of the relay'),
  }),
)
  .array()
  .configure({ ref: 'pool_relays' })

export type PoolRelays = typeof PoolRelaysSchema.infer

export const PoolDelegatorsSchema = type(
  type({
    address: type('string').describe('Bech32 encoded stake addresses'),
    live_stake: type('string').describe('Currently delegated amount'),
  }),
)
  .array()
  .configure({ ref: 'pool_delegators' })

export type PoolDelegators = typeof PoolDelegatorsSchema.infer

export const PoolBlocksSchema = type(type('string').describe('Block hashes'))
  .array()
  .configure({ ref: 'pool_blocks' })

export type PoolBlocks = typeof PoolBlocksSchema.infer

export const PoolUpdatesSchema = type(
  type({
    tx_hash: type('string').describe('Transaction ID'),
    cert_index: type('number.integer').describe('Certificate within the transaction'),
    action: type("'registered' | 'deregistered'").describe('Action in the certificate'),
  }),
)
  .array()
  .configure({ ref: 'pool_updates' })

export type PoolUpdates = typeof PoolUpdatesSchema.infer

export const PoolVotesSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the proposal transaction.'),
    cert_index: type('number.integer').describe(
      'Index of the certificate within the proposal transaction.',
    ),
    vote: type("'yes' | 'no' | 'abstain'").describe('The Vote. Can be one of yes, no, abstain.'),
  }),
)
  .array()
  .configure({ ref: 'pool_votes' })

export type PoolVotes = typeof PoolVotesSchema.infer

export const AssetsSchema = type(
  type({
    asset: type('string').describe('Asset identifier'),
    quantity: type('string').describe('Current asset quantity'),
  }),
)
  .array()
  .configure({ ref: 'assets' })

export type Assets = typeof AssetsSchema.infer

export const AssetSchema = type({
  asset: type('string').describe('Hex-encoded asset full name'),
  policy_id: type('string').describe('Policy ID of the asset'),
  asset_name: type('string | null').describe('Hex-encoded asset name of the asset'),
  fingerprint: type('string').describe('CIP14 based user-facing fingerprint'),
  quantity: type('string').describe('Current asset quantity'),
  initial_mint_tx_hash: type('string').describe('ID of the initial minting transaction'),
  mint_or_burn_count: type('number.integer').describe('Count of mint and burn transactions'),
  onchain_metadata: type('unknown | null').describe(
    'On-chain metadata which SHOULD adhere to the valid standards,\nbased on which we perform the look up and display the asset\n(best effort)\n',
  ),
  'onchain_metadata_standard?': type(
    "'CIP25v1' | 'CIP25v2' | 'CIP68v1' | 'CIP68v2' | 'CIP68v3' | null",
  ).describe(
    'If on-chain metadata passes validation, we display the standard\nunder which it is valid\n',
  ),
  'onchain_metadata_extra?': type('string | null').describe('Arbitrary plutus data (CIP68).\n'),
  metadata: type(
    type({
      name: type('string').describe('Asset name'),
      description: type('string').describe('Asset description'),
      ticker: 'string | null',
      url: type('string | null').describe('Asset website'),
      logo: type('string | null').describe('Base64 encoded logo of the asset'),
      decimals: type('number.integer <= 255 | null').describe(
        'Number of decimal places of the asset unit',
      ),
    }),
  )
    .or('null')
    .describe(
      'Off-chain metadata fetched from GitHub based on network.\nMainnet: https://github.com/cardano-foundation/cardano-token-registry/\nTestnet: https://github.com/input-output-hk/metadata-registry-testnet/\n',
    ),
}).configure({ ref: 'asset' })

export type Asset = typeof AssetSchema.infer

export const AssetHistorySchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction containing the asset action'),
    action: type("'minted' | 'burned'").describe('Action executed upon the asset policy'),
    amount: type('string').describe('Asset amount of the specific action'),
  }),
)
  .array()
  .configure({ ref: 'asset_history' })

export type AssetHistory = typeof AssetHistorySchema.infer

export const AssetTxsSchema = type(type('string').describe('Hash of the transaction'))
  .array()
  .configure({ ref: 'asset_txs' })

export type AssetTxs = typeof AssetTxsSchema.infer

export const AssetTransactionsSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction'),
    tx_index: type('number.integer').describe('Transaction index within the block'),
    block_height: type('number.integer').describe('Block height'),
    block_time: type('number.integer').describe('Block creation time in UNIX time'),
  }),
)
  .array()
  .configure({ ref: 'asset_transactions' })

export type AssetTransactions = typeof AssetTransactionsSchema.infer

export const AssetAddressesSchema = type(
  type({
    address: type('string').describe('Address containing the specific asset'),
    quantity: type('string').describe('Asset quantity on the specific address'),
  }),
)
  .array()
  .configure({ ref: 'asset_addresses' })

export type AssetAddresses = typeof AssetAddressesSchema.infer

export const AssetUtxoContentSchema = type(
  type({
    address: type('string').describe('Bech32 encoded address holding the UTxO'),
    tx_hash: type('string').describe('Transaction hash of the UTXO'),
    output_index: type('number.integer').describe('UTXO index in the transaction'),
    amount: type(
      type({
        unit: type('string').describe('The unit of the value'),
        quantity: type('string').describe('The quantity of the unit'),
      }).describe('The sum of all the UTXO per asset'),
    ).array(),
    block: type('string').describe('Block hash of the UTXO'),
    block_height: type('number.integer').describe('Block number of the UTXO'),
    block_time: type('number.integer').describe('UNIX time of the block'),
    data_hash: type('string | null').describe('The hash of the transaction output datum'),
    inline_datum: type('string | null').describe('CBOR encoded inline datum'),
    inline_datum_json: type(type({}))
      .or('null')
      .describe('JSON representation of the inline datum'),
    reference_script_hash: type('string | null').describe(
      'The hash of the reference script of the output',
    ),
  }),
)
  .array()
  .configure({ ref: 'asset_utxo_content' })

export type AssetUtxoContent = typeof AssetUtxoContentSchema.infer

export const AssetPolicySchema = type(
  type({
    asset: type('string').describe('Concatenation of the policy_id and hex-encoded asset_name'),
    quantity: type('string').describe('Current asset quantity'),
  }),
)
  .array()
  .configure({ ref: 'asset_policy' })

export type AssetPolicy = typeof AssetPolicySchema.infer

export const ScriptsSchema = type(type({ script_hash: type('string').describe('Script hash') }))
  .array()
  .configure({ ref: 'scripts' })

export type Scripts = typeof ScriptsSchema.infer

export const ScriptSchema = type({
  script_hash: type('string').describe('Script hash'),
  type: type("'timelock' | 'plutusV1' | 'plutusV2' | 'plutusV3'").describe(
    'Type of the script language',
  ),
  serialised_size: type('number.integer | null').describe(
    'The size of the CBOR serialised script, if a Plutus script',
  ),
}).configure({ ref: 'script' })

export type Script = typeof ScriptSchema.infer

export const ScriptJsonSchema = type({
  json: type('string | unknown | unknown[] | number.integer | number | boolean | null').describe(
    'JSON contents of the `timelock` script, null for `plutus` scripts',
  ),
}).configure({ ref: 'script_json' })

export type ScriptJson = typeof ScriptJsonSchema.infer

export const ScriptCborSchema = type({
  cbor: type('string | null').describe(
    'CBOR contents of the `plutus` script, null for `timelocks`',
  ),
}).configure({ ref: 'script_cbor' })

export type ScriptCbor = typeof ScriptCborSchema.infer

export const ScriptRedeemersSchema = type(
  type({
    tx_hash: type('string').describe('Hash of the transaction'),
    tx_index: type('number.integer').describe(
      'The index of the redeemer pointer in the transaction',
    ),
    purpose: type("'spend' | 'mint' | 'cert' | 'reward' | 'vote' | 'propose'").describe(
      'Validation purpose',
    ),
    redeemer_data_hash: type('string').describe('Datum hash of the redeemer'),
    datum_hash: type('string').describe('Datum hash'),
    unit_mem: type('string').describe('The budget in Memory to run a script'),
    unit_steps: type('string').describe('The budget in CPU steps to run a script'),
    fee: type('string').describe('The fee consumed to run the script'),
  }),
)
  .array()
  .configure({ ref: 'script_redeemers' })

export type ScriptRedeemers = typeof ScriptRedeemersSchema.infer

export const ScriptUtxosSchema = type(
  type({
    address: type('string').describe(
      'Bech32 encoded address of the UTXO holding the reference script',
    ),
    tx_hash: type('string').describe('Transaction hash of the UTXO'),
    output_index: type('number.integer').describe('UTXO index in the transaction'),
    amount: type(
      type({
        unit: type('string').describe('The unit of the value'),
        quantity: type('string').describe('The quantity of the unit'),
      }).describe('The sum of all the UTXO per asset'),
    ).array(),
    block: type('string').describe('Block hash of the UTXO'),
    data_hash: type('string | null').describe('The hash of the transaction output datum'),
    inline_datum: type('string | null').describe('CBOR encoded inline datum'),
    reference_script_hash: type('string').describe(
      'The hash of the reference script of the output. Equals the queried script hash.',
    ),
  }),
)
  .array()
  .configure({ ref: 'script_utxos' })

export type ScriptUtxos = typeof ScriptUtxosSchema.infer

export const ScriptDatumSchema = type({
  json_value: type('unknown').describe('JSON content of the datum'),
}).configure({ ref: 'script_datum' })

export type ScriptDatum = typeof ScriptDatumSchema.infer

export const ScriptDatumCborSchema = type({
  cbor: type('string').describe('CBOR serialized datum'),
}).configure({ ref: 'script_datum_cbor' })

export type ScriptDatumCbor = typeof ScriptDatumCborSchema.infer

export const UtilsAddressesXpubSchema = type({
  xpub: type('string').describe('Script hash'),
  role: type('number.integer').describe('Account role'),
  index: type('number.integer').describe('Address index'),
  address: type('string').describe('Derived address'),
}).configure({ ref: 'utils_addresses_xpub' })

export type UtilsAddressesXpub = typeof UtilsAddressesXpubSchema.infer

export const MetricsSchema = type(
  type({
    time: type('number.integer').describe(
      'Starting time of the call count interval (ends midnight UTC) in UNIX time',
    ),
    calls: type('number.integer').describe('Sum of all calls for a particular day'),
  }),
)
  .array()
  .configure({ ref: 'metrics' })

export type Metrics = typeof MetricsSchema.infer

export const MetricsEndpointsSchema = type(
  type({
    time: type('number.integer').describe(
      'Starting time of the call count interval (ends midnight UTC) in UNIX time',
    ),
    calls: type('number.integer').describe('Sum of all calls for a particular day and endpoint'),
    endpoint: type('string').describe('Endpoint parent name'),
  }),
)
  .array()
  .configure({ ref: 'metrics_endpoints' })

export type MetricsEndpoints = typeof MetricsEndpointsSchema.infer

export const NetworkSchema = type({
  supply: type({
    max: type('string').describe('Maximum supply in Lovelaces'),
    total: type('string').describe('Current total (max supply - reserves) supply in Lovelaces'),
    circulating: type('string').describe(
      'Current circulating (UTXOs + withdrawables) supply in Lovelaces',
    ),
    locked: type('string').describe('Current supply locked by scripts in Lovelaces'),
    treasury: type('string').describe('Current supply locked in treasury'),
    reserves: type('string').describe('Current supply locked in reserves'),
  }),
  stake: type({
    live: type('string').describe('Current live stake in Lovelaces'),
    active: type('string').describe('Current active stake in Lovelaces'),
  }),
}).configure({ ref: 'network' })

export type Network = typeof NetworkSchema.infer

export const NetworkErasSchema = type(
  type({
    start: type({
      time: type('number.integer').describe(
        'Time in seconds relative to the start time of the network',
      ),
      slot: type('number.integer').describe('Absolute slot number'),
      epoch: type('number.integer').describe('Epoch number'),
    }).describe('Start of the blockchain era,\nrelative to the start of the network\n'),
    end: type({
      time: type('number.integer').describe(
        'Time in seconds relative to the start time of the network',
      ),
      slot: type('number.integer').describe('Absolute slot number'),
      epoch: type('number.integer').describe('Epoch number'),
    }).describe('End of the blockchain era,\nrelative to the start of the network\n'),
    parameters: type({
      epoch_length: type('number.integer').describe('Epoch length in number of slots'),
      slot_length: type('number.integer').describe('Slot length in seconds'),
      safe_zone: type('number.integer').describe(
        'Zone in which it is guaranteed that no hard fork can take place',
      ),
    }).describe('Era parameters'),
  }),
)
  .array()
  .configure({ ref: 'network-eras' })

export type NetworkEras = typeof NetworkErasSchema.infer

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
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _403Response = {
  description: 'Authentication secret is missing or invalid',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _404Response = {
  description: 'Component not found',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _418Response = {
  description:
    'IP has been auto-banned for extensive sending of requests after usage limit has been reached',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _425Response = {
  description: 'Mempool is already full, not accepting new txs straight away',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _429Response = {
  description: 'Usage limit reached',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _500Response = {
  description: 'Internal Server Error',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
export const _4252Response = {
  description: 'Pin queue is currently full, not accepting new txs straight away',
  content: {
    'application/json': {
      schema: resolver(type({ status_code: 'number.integer', error: 'string', message: 'string' })),
    },
  },
}
