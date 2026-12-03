import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fields: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BroadcastTxRequestSchema = Schema.Struct({
  txHex: Schema.String.annotate({ description: 'Signed raw tx hex to broadcast' }),
})

export type BroadcastTxRequest = Schema.Schema.Type<typeof BroadcastTxRequestSchema>

export const BroadcastTxResponseSchema = Schema.Struct({
  txid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Txid of successfully broadcasted transaction' }),
  ),
})

export type BroadcastTxResponse = Schema.Schema.Type<typeof BroadcastTxResponseSchema>

export const BurnTokenRequestSchema = Schema.Struct({
  burn: Schema.Array(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Amount of tokens to burn' }),
      ),
      tokenId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique token id we are burning' }),
      ),
    }),
  ).annotate({ description: 'Array of objects representing tokens to be burned' }),
  fee: Schema.Number.annotate({
    description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  }),
  from: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of addresses to send the token from',
    }),
  ),
  transfer: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(
          Schema.String.annotate({ description: 'Address to transfer tokens to' }),
        ),
        amount: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of tokens to send' }),
        ),
        tokenId: Schema.optionalKey(
          Schema.String.annotate({ description: 'ID of token we are sending' }),
        ),
      }),
    ),
  ),
})

export type BurnTokenRequest = Schema.Schema.Type<typeof BurnTokenRequestSchema>

export const BurnTokenResponseSchema = Schema.Struct({
  multisigOutputs: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ description: 'Array of indexes of multisig outputs' }),
  ),
  ntp1OutputIndexes: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Array of indexes transfering NTP1 tokens',
    }),
  ),
  txHex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unsigned, raw transaction hex of the transaction to burn the token',
    }),
  ),
})

export type BurnTokenResponse = Schema.Schema.Type<typeof BurnTokenResponseSchema>

export const GetAddressBalanceResponseSchema = Schema.Number.annotate({
  description: 'Address balance in satoshis',
})

export type GetAddressBalanceResponse = Schema.Schema.Type<typeof GetAddressBalanceResponseSchema>

export const GetAddressInfoResponseSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'The Neblio Address' })),
  utxos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        blockheight: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blockheight of the UTXO' }),
        ),
        blocktime: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blocktime of the UTXO' }),
        ),
        index: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Index of the UTXO at this address' }),
        ),
        scriptPubKey: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object representing the scruptPubKey of the UTXO',
          }),
        ),
        tokens: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              aggregationPolicy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Whether the tokens can be aggregated together',
                }),
              ),
              amount: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of Tokens' }),
              ),
              divisibility: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: Schema.optionalKey(
                Schema.String.annotate({ description: 'TXID the token originally was issued in' }),
              ),
              lockStatus: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the token is locked, preventing more from being issued',
                }),
              ),
              tokenId: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique NTP1 identifier for this token' }),
              ),
            }),
          ).annotate({ description: 'Array of NTP1 tokens in this UTXO.' }),
        ),
        txid: Schema.optionalKey(Schema.String.annotate({ description: 'Txid of this UTXO' })),
        used: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the UTXO has been used' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of the UTXO in NEBL satoshi' }),
        ),
      }),
    ).annotate({ description: 'Array of UTXOs held at this address.' }),
  ),
})

export type GetAddressInfoResponse = Schema.Schema.Type<typeof GetAddressInfoResponseSchema>

export const GetAddressResponseSchema = Schema.Struct({
  addrStr: Schema.optionalKey(Schema.String.annotate({ description: 'Address in string form' })),
  balance: Schema.optionalKey(Schema.Number.annotate({ description: 'NEBL balance' })),
  balanceSat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'NEBL balance in satoshis' }),
  ),
  totalReceived: Schema.optionalKey(Schema.Number.annotate({ description: 'Total NEBL received' })),
  totalReceivedSat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL received in satoshis' }),
  ),
  totalSent: Schema.optionalKey(Schema.Number.annotate({ description: 'Total NEBL sent' })),
  totalSentSat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL sent satoshis' }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of transaction ids for this address',
    }),
  ),
  txAppearances: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of transactions for this address' }),
  ),
  unconfirmedBalance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Unconfirmed NEBL balance' }),
  ),
  unconfirmedBalanceSat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Unconfirmed NEBL balance in satoshis' }),
  ),
  unconfirmedTxAppearances: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of unconfirmed transactions for this address' }),
  ),
})

export type GetAddressResponse = Schema.Schema.Type<typeof GetAddressResponseSchema>

export const GetAddressTotalReceivedResponseSchema = Schema.Number.annotate({
  description: 'Address total received in satoshis',
})

export type GetAddressTotalReceivedResponse = Schema.Schema.Type<
  typeof GetAddressTotalReceivedResponseSchema
>

export const GetAddressTotalSentResponseSchema = Schema.Number.annotate({
  description: 'Address total sent in satoshis',
})

export type GetAddressTotalSentResponse = Schema.Schema.Type<
  typeof GetAddressTotalSentResponseSchema
>

export const GetAddressUnconfirmedBalanceResponseSchema = Schema.Number.annotate({
  description: 'Address unconfirmed balance in satoshis',
})

export type GetAddressUnconfirmedBalanceResponse = Schema.Schema.Type<
  typeof GetAddressUnconfirmedBalanceResponseSchema
>

export const GetAddressUtxosResponseSchema = Schema.Array(
  Schema.Struct({
    address: Schema.optionalKey(Schema.String.annotate({ description: 'Address' })),
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'NEBL amount' })),
    confirmations: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of confirmations' }),
    ),
    scriptPubKey: Schema.optionalKey(Schema.String.annotate({ description: 'scriptPubKey' })),
    ts: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
    txid: Schema.optionalKey(Schema.String.annotate({ description: 'Transaction ID' })),
    vout: Schema.optionalKey(Schema.Number.annotate({ description: 'vout' })),
  }),
).annotate({ description: "Array of objects representing this address' UTXOs" })

export type GetAddressUtxosResponse = Schema.Schema.Type<typeof GetAddressUtxosResponseSchema>

export const GetBlockIndexResponseSchema = Schema.Struct({
  blockHash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the requested block' }),
  ),
})

export type GetBlockIndexResponse = Schema.Schema.Type<typeof GetBlockIndexResponseSchema>

export const GetBlockResponseSchema = Schema.Struct({
  bits: Schema.optionalKey(Schema.String.annotate({ description: 'Block bits' })),
  confirmations: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of confirmations block has' }),
  ),
  difficulty: Schema.optionalKey(Schema.Number.annotate({ description: 'Block difficulty' })),
  hash: Schema.optionalKey(Schema.String.annotate({ description: 'Block hash' })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: 'Block height' })),
  merkleroot: Schema.optionalKey(Schema.String.annotate({ description: 'Merkleroot of block' })),
  nextblockhash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the next block on the chain' }),
  ),
  nonce: Schema.optionalKey(Schema.Number.annotate({ description: 'Block nonce' })),
  previousblockhash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the previous block on the chain' }),
  ),
  reward: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of NEBL awarded in this block' }),
  ),
  size: Schema.optionalKey(Schema.Number.annotate({ description: 'Block size in bytes' })),
  time: Schema.optionalKey(Schema.Number.annotate({ description: 'Block time relative to epoch' })),
  tx: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of tx ids in the block' }),
  ),
  version: Schema.optionalKey(Schema.Number.annotate({ description: 'Block version' })),
})

export type GetBlockResponse = Schema.Schema.Type<typeof GetBlockResponseSchema>

export const GetFaucetResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      txId: Schema.optionalKey(
        Schema.String.annotate({ description: 'TXID of a successful withdrawal' }),
      ),
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the withdrawal was successful' }),
  ),
})

export type GetFaucetResponse = Schema.Schema.Type<typeof GetFaucetResponseSchema>

export const GetRawTxResponseSchema = Schema.Struct({
  rawtx: Schema.optionalKey(
    Schema.String.annotate({ description: 'Raw hex representing the transaction' }),
  ),
})

export type GetRawTxResponse = Schema.Schema.Type<typeof GetRawTxResponseSchema>

export const GetStatusResponseSchema = Schema.Struct({}).annotate({
  description:
    'Depending on the function called, the structure and information contained in this object will vary',
})

export type GetStatusResponse = Schema.Schema.Type<typeof GetStatusResponseSchema>

export const GetSyncResponseSchema = Schema.Struct({
  blockChainHeight: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current blockchain height' }),
  ),
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Recent sync error messages' })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: 'Height node is synced to' })),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Current sync status' })),
  syncPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current sync percentage' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Node type' })),
}).annotate({ description: 'Object containing node sync status' })

export type GetSyncResponse = Schema.Schema.Type<typeof GetSyncResponseSchema>

export const GetTokenHoldersResponseSchema = Schema.Struct({
  aggregationPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the tokesn are aggregatable' }),
  ),
  divibility: Schema.optionalKey(
    Schema.Number.annotate({ description: 'How many decimal points the token is divisble to' }),
  ),
  holders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        amount: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  lockStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether new issuances of this token are locked' }),
  ),
  someUtxo: Schema.optionalKey(Schema.String.annotate({ description: 'A UTXO of this token' })),
  tokenId: Schema.optionalKey(Schema.String.annotate({ description: 'TokenId of the token' })),
})

export type GetTokenHoldersResponse = Schema.Schema.Type<typeof GetTokenHoldersResponseSchema>

export const GetTokenIdResponseSchema = Schema.Struct({
  tokenId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID of the token' })),
  tokenName: Schema.optionalKey(
    Schema.String.annotate({ description: 'String representing the token Symbol' }),
  ),
})

export type GetTokenIdResponse = Schema.Schema.Type<typeof GetTokenIdResponseSchema>

export const GetTokenMetadataResponseSchema = Schema.Struct({
  aggregationPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the tokens are aggregatable' }),
  ),
  divisibility: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Decimal places the token is divisible to' }),
  ),
  firstBlock: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Block number token was issued in' }),
  ),
  initialIssuanceAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total tokens issued in initial issuance' }),
  ),
  issuanceTxid: Schema.optionalKey(
    Schema.String.annotate({ description: 'TXID the token was issued with' }),
  ),
  issueAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Address that issued the tokens' }),
  ),
  lockStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether issuance of more tokens is locked' }),
  ),
  metadataOfIssuance: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Token description' }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of token issuer' }),
          ),
          tokenName: Schema.optionalKey(Schema.String.annotate({ description: 'Token symbol' })),
          userData: Schema.optionalKey(
            Schema.Struct({
              meta: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }).annotate({ description: 'Metadata set by user on token' }),
          ),
        }),
      ),
    }).annotate({ description: 'Metadata set at issuance' }),
  ),
  metadataOfUtxo: Schema.optionalKey(
    Schema.Struct({
      userData: Schema.optionalKey(
        Schema.Struct({ meta: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }).annotate({
          description: 'Metadata set by user on token for UTXO',
        }),
      ),
    }).annotate({ description: 'Metadata set for UTXO' }),
  ),
  numOfBurns: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of times tokens have been burned' }),
  ),
  numOfHolders: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of addresses this token is held at' }),
  ),
  numOfIssuance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of times this token has been issued' }),
  ),
  numOfTransfers: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of transactions of this token' }),
  ),
  someUtxo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Example UTXO containing this token.' }),
  ),
  tokenId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the token' })),
  totalSupply: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of tokens in supply' }),
  ),
})

export type GetTokenMetadataResponse = Schema.Schema.Type<typeof GetTokenMetadataResponseSchema>

export const GetTransactionInfoResponseSchema = Schema.Struct({
  blockhash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the block this transaction is in' }),
  ),
  blockheight: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Block height of this transaction' }),
  ),
  blocktime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Block time of this transaction' }),
  ),
  confirmations: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of transaction confirmations' }),
  ),
  fee: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total NEBL used as fee for this transcation in satoshis',
    }),
  ),
  hex: Schema.optionalKey(Schema.String.annotate({ description: 'Transaction in raw hex' })),
  locktime: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction locktime' })),
  time: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction time' })),
  totalsent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL sent in this transaction in satoshis' }),
  ),
  txid: Schema.optionalKey(Schema.String.annotate({ description: 'TXID of transaction' })),
  version: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction version' })),
  vin: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        previousOutput: Schema.optionalKey(
          Schema.Struct({
            addresses: Schema.optionalKey(Schema.Array(Schema.String)),
            asm: Schema.optionalKey(Schema.String),
            hex: Schema.optionalKey(Schema.String),
            reqSigs: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
        scriptSig: Schema.optionalKey(
          Schema.Struct({
            asm: Schema.optionalKey(Schema.String),
            hex: Schema.optionalKey(Schema.String),
          }),
        ),
        sequence: Schema.optionalKey(Schema.Number),
        tokens: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              aggregationPolicy: Schema.optionalKey(
                Schema.String.annotate({ description: 'Whether the tokens are aggregatable' }),
              ),
              amount: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of tokens' }),
              ),
              divisibility: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: Schema.optionalKey(
                Schema.String.annotate({ description: 'TXID the token was issued in' }),
              ),
              lockStatus: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether issuance of more tokens is locked',
                }),
              ),
              tokenId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the token' }),
              ),
            }),
          ),
        ),
        txid: Schema.optionalKey(Schema.String.annotate({ description: 'TXID of the input' })),
        value: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of input in NEBL satoshi' }),
        ),
        vout: Schema.optionalKey(Schema.Number.annotate({ description: 'output index' })),
      }),
    ).annotate({ description: 'Array of transaction inputs' }),
  ),
  vout: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        blockheight: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blockheight of this transaction' }),
        ),
        n: Schema.optionalKey(Schema.Number.annotate({ description: 'Output index' })),
        scriptPubKey: Schema.optionalKey(
          Schema.Struct({
            addresses: Schema.optionalKey(Schema.Array(Schema.String)),
            asm: Schema.optionalKey(Schema.String),
            hex: Schema.optionalKey(Schema.String),
            reqSigs: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
        tokens: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              aggregationPolicy: Schema.optionalKey(
                Schema.String.annotate({ description: 'Whether the tokens are aggregatable' }),
              ),
              amount: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of tokens' }),
              ),
              divisibility: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: Schema.optionalKey(
                Schema.String.annotate({ description: 'TXID the token was issued in' }),
              ),
              lockStatus: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether issuance of more tokens is locked',
                }),
              ),
              tokenId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the token' }),
              ),
            }),
          ),
        ),
        used: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether this output has now been used' }),
        ),
        usedBlockheight: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blockheight this output was used in' }),
        ),
        usedTxid: Schema.optionalKey(
          Schema.String.annotate({ description: 'TXID this output was used in' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of the output in NEBL satoshi' }),
        ),
      }),
    ).annotate({ description: 'Array of transaction outputs' }),
  ),
})

export type GetTransactionInfoResponse = Schema.Schema.Type<typeof GetTransactionInfoResponseSchema>

export const GetTxResponseSchema = Schema.Struct({
  blockhash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the block this transaction is in' }),
  ),
  blockheight: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Block height of this transaction' }),
  ),
  blocktime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Block time of this transaction' }),
  ),
  confirmations: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of transaction confirmations' }),
  ),
  fee: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total NEBL used as fee for this transcation in satoshis',
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL used in fees for this transaction' }),
  ),
  locktime: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction locktime' })),
  size: Schema.optionalKey(Schema.Number.annotate({ description: 'Transcation size in bytes' })),
  time: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction time' })),
  totalsent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL sent in this transaction in satoshis' }),
  ),
  txid: Schema.optionalKey(Schema.String.annotate({ description: 'TXID of transaction' })),
  valueIn: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL input in this transaction' }),
  ),
  valueOut: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total NEBL output in this transaction' }),
  ),
  version: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction version' })),
  vin: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        n: Schema.optionalKey(Schema.Number.annotate({ description: 'input index' })),
        scriptSig: Schema.optionalKey(
          Schema.Struct({
            asm: Schema.optionalKey(Schema.String),
            hex: Schema.optionalKey(Schema.String),
          }),
        ),
        sequence: Schema.optionalKey(Schema.Number),
        txid: Schema.optionalKey(Schema.String.annotate({ description: 'TXID of the input' })),
        value: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of input in NEBL' }),
        ),
        valueSat: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of input in NEBL satoshi' }),
        ),
        vout: Schema.optionalKey(Schema.Number.annotate({ description: 'output index' })),
      }),
    ).annotate({ description: 'Array of transaction inputs' }),
  ),
  vout: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        blockheight: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blockheight of this transaction' }),
        ),
        n: Schema.optionalKey(Schema.Number.annotate({ description: 'Output index' })),
        scriptPubKey: Schema.optionalKey(
          Schema.Struct({
            addresses: Schema.optionalKey(Schema.Array(Schema.String)),
            asm: Schema.optionalKey(Schema.String),
            hex: Schema.optionalKey(Schema.String),
            reqSigs: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
        used: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether this output has now been used' }),
        ),
        usedBlockheight: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Blockheight this output was used in' }),
        ),
        usedTxid: Schema.optionalKey(
          Schema.String.annotate({ description: 'TXID this output was used in' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Value of the output in NEBL' }),
        ),
      }),
    ).annotate({ description: 'Array of transaction outputs' }),
  ),
})

export type GetTxResponse = Schema.Schema.Type<typeof GetTxResponseSchema>

export const GetTxsResponseSchema = Schema.Struct({
  pagesTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of pages of transactions' }),
  ),
  txs: Schema.optionalKey(
    Schema.Array(GetTxResponseSchema).annotate({ description: 'Array of transaction objects' }),
  ),
}).annotate({ description: 'Object containing an array of transaction objects' })

export type GetTxsResponse = Schema.Schema.Type<typeof GetTxsResponseSchema>

export const IssueTokenRequestSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Number of tokens to issue' }),
  divisibility: Schema.Number.annotate({
    description: 'Number of decimal places the token should be divisble by (0-7)',
  }),
  fee: Schema.Number.annotate({
    description: 'Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)',
  }),
  flags: Schema.optionalKey(
    Schema.Struct({
      splitChange: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
        }),
      ),
    }).annotate({
      description: 'Object representing flags that potentialy modify this transaction',
    }),
  ),
  issueAddress: Schema.String.annotate({ description: 'Address issuing the token' }),
  metadata: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Long name or description of token (ex. Nibble)' }),
      ),
      encryptions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.String.annotate({ description: 'key format (pem or der)' }),
            ),
            key: Schema.optionalKey(
              Schema.String.annotate({ description: 'userData key to encrypt' }),
            ),
            pubkey: Schema.optionalKey(
              Schema.String.annotate({ description: 'RSA public key used for encryption' }),
            ),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'pkcs1 or pkcs8' })),
          }),
        ).annotate({
          description: 'Array of encryption instruction objects for encrypting userData',
        }),
      ),
      issuer: Schema.optionalKey(Schema.String.annotate({ description: 'Name of token issuer' })),
      rules: Schema.optionalKey(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.Struct({
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether this rule can be modified in future transactions',
                }),
              ),
              validUntil: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Blockheight at wh' }),
              ),
            }).annotate({ description: 'Object describing expiration rules of the token' }),
          ),
          fees: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Address fee is auto sent to' }),
                    ),
                    tokenId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'How fee should be paid, either with a tokenId, or with NEBL if null',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Array of objects describing fee rules' }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether this rule can be modified in future transactions',
                }),
              ),
            }),
          ),
          holders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address that can hold the token' }),
                ),
                locked: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether this rule can be modified in future transactions',
                  }),
                ),
              }),
            ).annotate({
              description: 'Array of objects describing what addresses can hold the token',
            }),
          ),
        }).annotate({ description: 'Object describing token rules' }),
      ),
      tokenName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Token Symbol it will be identified by (ex. NIBBL)',
        }),
      ),
      urls: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dataHash: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Hash of data at the URL, used for verification',
              }),
            ),
            mimeType: Schema.optionalKey(
              Schema.String.annotate({ description: 'mimeType of URL content' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the URL' })),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'Actual URL' })),
          }),
        ),
      ),
      userData: Schema.optionalKey(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }).annotate({ description: 'Metadata set by user on token' }),
      ),
    }).annotate({ description: 'Object representing all metadata at token issuance' }),
  ),
  reissuable: Schema.Boolean.annotate({ description: 'whether the token should be reissuable' }),
  transfer: Schema.Array(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Address to send the amount of issued tokens to' }),
      ),
      amount: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type IssueTokenRequest = Schema.Schema.Type<typeof IssueTokenRequestSchema>

export const IssueTokenResponseSchema = Schema.Struct({
  tokenId: Schema.optionalKey(
    Schema.String.annotate({ description: 'TokenId of the to be issued token' }),
  ),
  txHex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unsigned, raw transaction hex of the transaction to issue the token',
    }),
  ),
})

export type IssueTokenResponse = Schema.Schema.Type<typeof IssueTokenResponseSchema>

export const RpcRequestSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('neblio-apis'))).annotate({
    description: 'Identifier of RCP caller',
    jsonSchemaExamples: ['neblio-apis'],
  }),
  jsonrpc: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))).annotate({
    description: 'JSON-RPC version',
    jsonSchemaExamples: ['1.0'],
  }),
  method: Schema.String.annotate({
    description: 'Name of the Neblio RPC method to call',
    jsonSchemaExamples: ['getstakinginfo'],
  }),
  params: Schema.Array(Schema.String).annotate({
    description: 'Array of string params that should be passed to the RPC method.',
    jsonSchemaExamples: [[]],
  }),
})

export type RpcRequest = Schema.Schema.Type<typeof RpcRequestSchema>

export const RpcResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Object containing any error information.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of RCP caller' })),
  result: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Object containing the response output.' }),
  ),
}).annotate({ description: 'Object containing the JSON response from the Neblio node.' })

export type RpcResponse = Schema.Schema.Type<typeof RpcResponseSchema>

export const SendTokenRequestSchema = Schema.Struct({
  fee: Schema.Number.annotate({
    description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  }),
  flags: Schema.optionalKey(
    Schema.Struct({
      splitChange: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
        }),
      ),
    }).annotate({
      description: 'Object representing flags that potentialy modify this transaction',
    }),
  ),
  from: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of addresses to send the token from',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Long name or description of token (ex. Nibble)' }),
      ),
      encryptions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.String.annotate({ description: 'key format (pem or der)' }),
            ),
            key: Schema.optionalKey(
              Schema.String.annotate({ description: 'userData key to encrypt' }),
            ),
            pubkey: Schema.optionalKey(
              Schema.String.annotate({ description: 'RSA public key used for encryption' }),
            ),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'pkcs1 or pkcs8' })),
          }),
        ).annotate({
          description: 'Array of encryption instruction objects for encrypting userData',
        }),
      ),
      issuer: Schema.optionalKey(Schema.String.annotate({ description: 'Name of token issuer' })),
      rules: Schema.optionalKey(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.Struct({
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether this rule can be modified in future transactions',
                }),
              ),
              validUntil: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Blockheight at wh' }),
              ),
            }).annotate({ description: 'Object describing expiration rules of the token' }),
          ),
          fees: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Address fee is auto sent to' }),
                    ),
                    tokenId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'How fee should be paid, either with a tokenId, or with NEBL if null',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Array of objects describing fee rules' }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether this rule can be modified in future transactions',
                }),
              ),
            }),
          ),
          holders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address that can hold the token' }),
                ),
                locked: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether this rule can be modified in future transactions',
                  }),
                ),
              }),
            ).annotate({
              description: 'Array of objects describing what addresses can hold the token',
            }),
          ),
        }).annotate({ description: 'Object describing token rules' }),
      ),
      tokenName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Token Symbol it will be identified by (ex. NIBBL)',
        }),
      ),
      urls: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dataHash: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Hash of data at the URL, used for verification',
              }),
            ),
            mimeType: Schema.optionalKey(
              Schema.String.annotate({ description: 'mimeType of URL content' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the URL' })),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'Actual URL' })),
          }),
        ),
      ),
      userData: Schema.optionalKey(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }).annotate({ description: 'Metadata set by user on token' }),
      ),
    }).annotate({ description: 'Object representing all metadata at token issuance' }),
  ),
  sendutxo: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of UTXOs to send the token from' }),
  ),
  to: Schema.Array(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Address to transfer tokens to' }),
      ),
      amount: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of tokens to send' }),
      ),
      tokenId: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of token we are sending' }),
      ),
    }),
  ),
})

export type SendTokenRequest = Schema.Schema.Type<typeof SendTokenRequestSchema>

export const SendTokenResponseSchema = Schema.Struct({
  multisigOutputs: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ description: 'Array of indexes of multisig outputs' }),
  ),
  ntp1OutputIndexes: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Array of indexes transfering NTP1 tokens',
    }),
  ),
  txHex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unsigned, raw transaction hex of the transaction to send the token',
    }),
  ),
})

export type SendTokenResponse = Schema.Schema.Type<typeof SendTokenResponseSchema>

export const SendTxRequestSchema = Schema.Struct({
  rawtx: Schema.String.annotate({ description: 'Signed raw tx hex to broadcast' }),
})

export type SendTxRequest = Schema.Schema.Type<typeof SendTxRequestSchema>

export const RpcAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const BroadcastTxRequestRequestBody = {
  content: { 'application/json': { schema: BroadcastTxRequestSchema } },
  description: 'Object representing a transaction to broadcast',
  required: true,
}
export const BurnTokenRequestRequestBody = {
  content: { 'application/json': { schema: BurnTokenRequestSchema } },
  description: 'Object representing the token to be burned',
  required: true,
}
export const IssueTokenRequestRequestBody = {
  content: { 'application/json': { schema: IssueTokenRequestSchema } },
  description: 'Object representing the token to be created',
  required: true,
}
export const SendTokenRequestRequestBody = {
  content: { 'application/json': { schema: SendTokenRequestSchema } },
  description: 'Object representing the token to be sent',
  required: true,
}
export const SendTxRequestRequestBody = {
  content: { 'application/json': { schema: SendTxRequestSchema } },
  description: 'Object representing a transaction to broadcast',
  required: true,
}

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RpcRequestSchema),
  response: Schema.toStandardSchemaV1(RpcResponseSchema),
})

export const getInsAddrAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressResponseSchema),
})

export const getInsAddrAddressBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressBalanceResponseSchema),
})

export const getInsAddrAddressTotalReceivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressTotalReceivedResponseSchema),
})

export const getInsAddrAddressTotalSentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressTotalSentResponseSchema),
})

export const getInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema),
})

export const getInsAddrAddressUtxoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressUtxosResponseSchema),
})

export const getInsBlockIndexBlockindexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blockindex: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBlockIndexResponseSchema),
})

export const getInsBlockBlockhashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBlockResponseSchema),
})

export const getInsRawtxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetRawTxResponseSchema),
})

export const getInsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetStatusResponseSchema),
})

export const getInsSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetSyncResponseSchema),
})

export const postInsTxSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendTxRequestSchema),
  response: Schema.toStandardSchemaV1(BroadcastTxResponseSchema),
})

export const getInsTxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTxResponseSchema),
})

export const getInsTxsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String),
      block: Schema.optionalKey(Schema.String),
      pageNum: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTxsResponseSchema),
})

export const getNtp1AddressinfoAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressInfoResponseSchema),
})

export const postNtp1BroadcastHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BroadcastTxRequestSchema),
  response: Schema.toStandardSchemaV1(BroadcastTxResponseSchema),
})

export const postNtp1BurntokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BurnTokenRequestSchema),
  response: Schema.toStandardSchemaV1(BurnTokenResponseSchema),
})

export const postNtp1IssueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IssueTokenRequestSchema),
  response: Schema.toStandardSchemaV1(IssueTokenResponseSchema),
})

export const postNtp1SendtokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendTokenRequestSchema),
  response: Schema.toStandardSchemaV1(SendTokenResponseSchema),
})

export const getNtp1StakeholdersTokenidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTokenHoldersResponseSchema),
})

export const getNtp1TokenidTokensymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTokenIdResponseSchema),
})

export const getNtp1TokenmetadataTokenidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verbosity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema),
})

export const getNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String, utxo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verbosity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema),
})

export const getNtp1TransactioninfoTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTransactionInfoResponseSchema),
})

export const getTestnetFaucetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.String,
      amount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetFaucetResponseSchema),
})

export const getTestnetInsAddrAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressResponseSchema),
})

export const getTestnetInsAddrAddressBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressBalanceResponseSchema),
})

export const getTestnetInsAddrAddressTotalReceivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressTotalReceivedResponseSchema),
})

export const getTestnetInsAddrAddressTotalSentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressTotalSentResponseSchema),
})

export const getTestnetInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema),
})

export const getTestnetInsAddrAddressUtxoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressUtxosResponseSchema),
})

export const getTestnetInsBlockIndexBlockindexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blockindex: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBlockIndexResponseSchema),
})

export const getTestnetInsBlockBlockhashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBlockResponseSchema),
})

export const getTestnetInsRawtxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetRawTxResponseSchema),
})

export const getTestnetInsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetStatusResponseSchema),
})

export const getTestnetInsSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetSyncResponseSchema),
})

export const postTestnetInsTxSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendTxRequestSchema),
  response: Schema.toStandardSchemaV1(BroadcastTxResponseSchema),
})

export const getTestnetInsTxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTxResponseSchema),
})

export const getTestnetInsTxsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String),
      block: Schema.optionalKey(Schema.String),
      pageNum: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTxsResponseSchema),
})

export const getTestnetNtp1AddressinfoAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAddressInfoResponseSchema),
})

export const postTestnetNtp1BroadcastHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BroadcastTxRequestSchema),
  response: Schema.toStandardSchemaV1(BroadcastTxResponseSchema),
})

export const postTestnetNtp1BurntokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BurnTokenRequestSchema),
  response: Schema.toStandardSchemaV1(BurnTokenResponseSchema),
})

export const postTestnetNtp1IssueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IssueTokenRequestSchema),
  response: Schema.toStandardSchemaV1(IssueTokenResponseSchema),
})

export const postTestnetNtp1SendtokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendTokenRequestSchema),
  response: Schema.toStandardSchemaV1(SendTokenResponseSchema),
})

export const getTestnetNtp1StakeholdersTokenidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTokenHoldersResponseSchema),
})

export const getTestnetNtp1TokenidTokensymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTokenIdResponseSchema),
})

export const getTestnetNtp1TokenmetadataTokenidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verbosity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema),
})

export const getTestnetNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String, utxo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verbosity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema),
})

export const getTestnetNtp1TransactioninfoTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTransactionInfoResponseSchema),
})
