import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fields: v.string(),
    message: v.string(),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const BroadcastTxRequestSchema = v.object({
  txHex: v.pipe(v.string(), v.description('Signed raw tx hex to broadcast')),
})

export type BroadcastTxRequest = v.InferOutput<typeof BroadcastTxRequestSchema>

export const BroadcastTxResponseSchema = v.partial(
  v.object({
    txid: v.pipe(v.string(), v.description('Txid of successfully broadcasted transaction')),
  }),
)

export type BroadcastTxResponse = v.InferOutput<typeof BroadcastTxResponseSchema>

export const BurnTokenRequestSchema = v.object({
  burn: v.pipe(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.number(), v.description('Amount of tokens to burn')),
          tokenId: v.pipe(v.string(), v.description('Unique token id we are burning')),
        }),
      ),
    ),
    v.description('Array of objects representing tokens to be burned'),
  ),
  fee: v.pipe(
    v.number(),
    v.description('Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)'),
  ),
  from: v.optional(
    v.pipe(v.array(v.string()), v.description('Array of addresses to send the token from')),
  ),
  transfer: v.optional(
    v.array(
      v.partial(
        v.object({
          address: v.pipe(v.string(), v.description('Address to transfer tokens to')),
          amount: v.pipe(v.number(), v.description('Number of tokens to send')),
          tokenId: v.pipe(v.string(), v.description('ID of token we are sending')),
        }),
      ),
    ),
  ),
})

export type BurnTokenRequest = v.InferOutput<typeof BurnTokenRequestSchema>

export const BurnTokenResponseSchema = v.partial(
  v.object({
    multisigOutputs: v.pipe(
      v.array(v.number()),
      v.description('Array of indexes of multisig outputs'),
    ),
    ntp1OutputIndexes: v.pipe(
      v.array(v.number()),
      v.description('Array of indexes transfering NTP1 tokens'),
    ),
    txHex: v.pipe(
      v.string(),
      v.description('Unsigned, raw transaction hex of the transaction to burn the token'),
    ),
  }),
)

export type BurnTokenResponse = v.InferOutput<typeof BurnTokenResponseSchema>

export const GetAddressBalanceResponseSchema = v.pipe(
  v.number(),
  v.description('Address balance in satoshis'),
)

export type GetAddressBalanceResponse = v.InferOutput<typeof GetAddressBalanceResponseSchema>

export const GetAddressInfoResponseSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('The Neblio Address')),
    utxos: v.pipe(
      v.array(
        v.partial(
          v.object({
            blockheight: v.pipe(v.number(), v.description('Blockheight of the UTXO')),
            blocktime: v.pipe(v.number(), v.description('Blocktime of the UTXO')),
            index: v.pipe(v.number(), v.description('Index of the UTXO at this address')),
            scriptPubKey: v.pipe(
              v.object({}),
              v.description('Object representing the scruptPubKey of the UTXO'),
            ),
            tokens: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    aggregationPolicy: v.pipe(
                      v.string(),
                      v.description('Whether the tokens can be aggregated together'),
                    ),
                    amount: v.pipe(v.number(), v.description('Number of Tokens')),
                    divisibility: v.pipe(
                      v.number(),
                      v.description('Decimal places the token is divisible to'),
                    ),
                    issueTxid: v.pipe(
                      v.string(),
                      v.description('TXID the token originally was issued in'),
                    ),
                    lockStatus: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the token is locked, preventing more from being issued',
                      ),
                    ),
                    tokenId: v.pipe(
                      v.string(),
                      v.description('Unique NTP1 identifier for this token'),
                    ),
                  }),
                ),
              ),
              v.description('Array of NTP1 tokens in this UTXO.'),
            ),
            txid: v.pipe(v.string(), v.description('Txid of this UTXO')),
            used: v.pipe(v.boolean(), v.description('Whether the UTXO has been used')),
            value: v.pipe(v.number(), v.description('Value of the UTXO in NEBL satoshi')),
          }),
        ),
      ),
      v.description('Array of UTXOs held at this address.'),
    ),
  }),
)

export type GetAddressInfoResponse = v.InferOutput<typeof GetAddressInfoResponseSchema>

export const GetAddressResponseSchema = v.partial(
  v.object({
    addrStr: v.pipe(v.string(), v.description('Address in string form')),
    balance: v.pipe(v.number(), v.description('NEBL balance')),
    balanceSat: v.pipe(v.number(), v.description('NEBL balance in satoshis')),
    totalReceived: v.pipe(v.number(), v.description('Total NEBL received')),
    totalReceivedSat: v.pipe(v.number(), v.description('Total NEBL received in satoshis')),
    totalSent: v.pipe(v.number(), v.description('Total NEBL sent')),
    totalSentSat: v.pipe(v.number(), v.description('Total NEBL sent satoshis')),
    transactions: v.pipe(
      v.array(v.string()),
      v.description('Array of transaction ids for this address'),
    ),
    txAppearances: v.pipe(v.number(), v.description('Number of transactions for this address')),
    unconfirmedBalance: v.pipe(v.number(), v.description('Unconfirmed NEBL balance')),
    unconfirmedBalanceSat: v.pipe(
      v.number(),
      v.description('Unconfirmed NEBL balance in satoshis'),
    ),
    unconfirmedTxAppearances: v.pipe(
      v.number(),
      v.description('Number of unconfirmed transactions for this address'),
    ),
  }),
)

export type GetAddressResponse = v.InferOutput<typeof GetAddressResponseSchema>

export const GetAddressTotalReceivedResponseSchema = v.pipe(
  v.number(),
  v.description('Address total received in satoshis'),
)

export type GetAddressTotalReceivedResponse = v.InferOutput<
  typeof GetAddressTotalReceivedResponseSchema
>

export const GetAddressTotalSentResponseSchema = v.pipe(
  v.number(),
  v.description('Address total sent in satoshis'),
)

export type GetAddressTotalSentResponse = v.InferOutput<typeof GetAddressTotalSentResponseSchema>

export const GetAddressUnconfirmedBalanceResponseSchema = v.pipe(
  v.number(),
  v.description('Address unconfirmed balance in satoshis'),
)

export type GetAddressUnconfirmedBalanceResponse = v.InferOutput<
  typeof GetAddressUnconfirmedBalanceResponseSchema
>

export const GetAddressUtxosResponseSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description('Address')),
        amount: v.pipe(v.number(), v.description('NEBL amount')),
        confirmations: v.pipe(v.number(), v.description('Number of confirmations')),
        scriptPubKey: v.pipe(v.string(), v.description('scriptPubKey')),
        ts: v.pipe(v.number(), v.description('Timestamp')),
        txid: v.pipe(v.string(), v.description('Transaction ID')),
        vout: v.pipe(v.number(), v.description('vout')),
      }),
    ),
  ),
  v.description("Array of objects representing this address' UTXOs"),
)

export type GetAddressUtxosResponse = v.InferOutput<typeof GetAddressUtxosResponseSchema>

export const GetBlockIndexResponseSchema = v.partial(
  v.object({ blockHash: v.pipe(v.string(), v.description('Hash of the requested block')) }),
)

export type GetBlockIndexResponse = v.InferOutput<typeof GetBlockIndexResponseSchema>

export const GetBlockResponseSchema = v.partial(
  v.object({
    bits: v.pipe(v.string(), v.description('Block bits')),
    confirmations: v.pipe(v.number(), v.description('Number of confirmations block has')),
    difficulty: v.pipe(v.number(), v.description('Block difficulty')),
    hash: v.pipe(v.string(), v.description('Block hash')),
    height: v.pipe(v.number(), v.description('Block height')),
    merkleroot: v.pipe(v.string(), v.description('Merkleroot of block')),
    nextblockhash: v.pipe(v.string(), v.description('Hash of the next block on the chain')),
    nonce: v.pipe(v.number(), v.description('Block nonce')),
    previousblockhash: v.pipe(v.string(), v.description('Hash of the previous block on the chain')),
    reward: v.pipe(v.number(), v.description('Number of NEBL awarded in this block')),
    size: v.pipe(v.number(), v.description('Block size in bytes')),
    time: v.pipe(v.number(), v.description('Block time relative to epoch')),
    tx: v.pipe(v.array(v.string()), v.description('Array of tx ids in the block')),
    version: v.pipe(v.number(), v.description('Block version')),
  }),
)

export type GetBlockResponse = v.InferOutput<typeof GetBlockResponseSchema>

export const GetFaucetResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({ txId: v.pipe(v.string(), v.description('TXID of a successful withdrawal')) }),
    ),
    status: v.pipe(v.string(), v.description('Whether the withdrawal was successful')),
  }),
)

export type GetFaucetResponse = v.InferOutput<typeof GetFaucetResponseSchema>

export const GetRawTxResponseSchema = v.partial(
  v.object({ rawtx: v.pipe(v.string(), v.description('Raw hex representing the transaction')) }),
)

export type GetRawTxResponse = v.InferOutput<typeof GetRawTxResponseSchema>

export const GetStatusResponseSchema = v.pipe(
  v.object({}),
  v.description(
    'Depending on the function called, the structure and information contained in this object will vary',
  ),
)

export type GetStatusResponse = v.InferOutput<typeof GetStatusResponseSchema>

export const GetSyncResponseSchema = v.pipe(
  v.partial(
    v.object({
      blockChainHeight: v.pipe(v.number(), v.description('Current blockchain height')),
      error: v.pipe(v.string(), v.description('Recent sync error messages')),
      height: v.pipe(v.number(), v.description('Height node is synced to')),
      status: v.pipe(v.string(), v.description('Current sync status')),
      syncPercentage: v.pipe(v.number(), v.description('Current sync percentage')),
      type: v.pipe(v.string(), v.description('Node type')),
    }),
  ),
  v.description('Object containing node sync status'),
)

export type GetSyncResponse = v.InferOutput<typeof GetSyncResponseSchema>

export const GetTokenHoldersResponseSchema = v.partial(
  v.object({
    aggregationPolicy: v.pipe(v.string(), v.description('Whether the tokesn are aggregatable')),
    divibility: v.pipe(
      v.number(),
      v.description('How many decimal points the token is divisble to'),
    ),
    holders: v.array(v.partial(v.object({ address: v.string(), amount: v.number() }))),
    lockStatus: v.pipe(
      v.boolean(),
      v.description('Whether new issuances of this token are locked'),
    ),
    someUtxo: v.pipe(v.string(), v.description('A UTXO of this token')),
    tokenId: v.pipe(v.string(), v.description('TokenId of the token')),
  }),
)

export type GetTokenHoldersResponse = v.InferOutput<typeof GetTokenHoldersResponseSchema>

export const GetTokenIdResponseSchema = v.partial(
  v.object({
    tokenId: v.pipe(v.string(), v.description('Unique ID of the token')),
    tokenName: v.pipe(v.string(), v.description('String representing the token Symbol')),
  }),
)

export type GetTokenIdResponse = v.InferOutput<typeof GetTokenIdResponseSchema>

export const GetTokenMetadataResponseSchema = v.partial(
  v.object({
    aggregationPolicy: v.pipe(v.string(), v.description('Whether the tokens are aggregatable')),
    divisibility: v.pipe(v.number(), v.description('Decimal places the token is divisible to')),
    firstBlock: v.pipe(v.number(), v.description('Block number token was issued in')),
    initialIssuanceAmount: v.pipe(
      v.number(),
      v.description('Total tokens issued in initial issuance'),
    ),
    issuanceTxid: v.pipe(v.string(), v.description('TXID the token was issued with')),
    issueAddress: v.pipe(v.string(), v.description('Address that issued the tokens')),
    lockStatus: v.pipe(v.boolean(), v.description('Whether issuance of more tokens is locked')),
    metadataOfIssuance: v.pipe(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Token description')),
              issuer: v.pipe(v.string(), v.description('Name of token issuer')),
              tokenName: v.pipe(v.string(), v.description('Token symbol')),
              userData: v.pipe(
                v.partial(
                  v.object({
                    meta: v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
                  }),
                ),
                v.description('Metadata set by user on token'),
              ),
            }),
          ),
        }),
      ),
      v.description('Metadata set at issuance'),
    ),
    metadataOfUtxo: v.pipe(
      v.partial(
        v.object({
          userData: v.pipe(
            v.partial(v.object({ meta: v.array(v.object({})) })),
            v.description('Metadata set by user on token for UTXO'),
          ),
        }),
      ),
      v.description('Metadata set for UTXO'),
    ),
    numOfBurns: v.pipe(v.number(), v.description('Number of times tokens have been burned')),
    numOfHolders: v.pipe(
      v.number(),
      v.description('Total number of addresses this token is held at'),
    ),
    numOfIssuance: v.pipe(
      v.number(),
      v.description('Total number of times this token has been issued'),
    ),
    numOfTransfers: v.pipe(v.number(), v.description('Total number of transactions of this token')),
    someUtxo: v.pipe(v.string(), v.description('Example UTXO containing this token.')),
    tokenId: v.pipe(v.string(), v.description('ID of the token')),
    totalSupply: v.pipe(v.number(), v.description('Total number of tokens in supply')),
  }),
)

export type GetTokenMetadataResponse = v.InferOutput<typeof GetTokenMetadataResponseSchema>

export const GetTransactionInfoResponseSchema = v.partial(
  v.object({
    blockhash: v.pipe(v.string(), v.description('Hash of the block this transaction is in')),
    blockheight: v.pipe(v.number(), v.description('Block height of this transaction')),
    blocktime: v.pipe(v.number(), v.description('Block time of this transaction')),
    confirmations: v.pipe(v.number(), v.description('Number of transaction confirmations')),
    fee: v.pipe(
      v.number(),
      v.description('Total NEBL used as fee for this transcation in satoshis'),
    ),
    hex: v.pipe(v.string(), v.description('Transaction in raw hex')),
    locktime: v.pipe(v.number(), v.description('Transaction locktime')),
    time: v.pipe(v.number(), v.description('Transaction time')),
    totalsent: v.pipe(v.number(), v.description('Total NEBL sent in this transaction in satoshis')),
    txid: v.pipe(v.string(), v.description('TXID of transaction')),
    version: v.pipe(v.number(), v.description('Transaction version')),
    vin: v.pipe(
      v.array(
        v.partial(
          v.object({
            previousOutput: v.partial(
              v.object({
                addresses: v.array(v.string()),
                asm: v.string(),
                hex: v.string(),
                reqSigs: v.number(),
                type: v.string(),
              }),
            ),
            scriptSig: v.partial(v.object({ asm: v.string(), hex: v.string() })),
            sequence: v.number(),
            tokens: v.array(
              v.partial(
                v.object({
                  aggregationPolicy: v.pipe(
                    v.string(),
                    v.description('Whether the tokens are aggregatable'),
                  ),
                  amount: v.pipe(v.number(), v.description('Number of tokens')),
                  divisibility: v.pipe(
                    v.number(),
                    v.description('Decimal places the token is divisible to'),
                  ),
                  issueTxid: v.pipe(v.string(), v.description('TXID the token was issued in')),
                  lockStatus: v.pipe(
                    v.boolean(),
                    v.description('Whether issuance of more tokens is locked'),
                  ),
                  tokenId: v.pipe(v.string(), v.description('ID of the token')),
                }),
              ),
            ),
            txid: v.pipe(v.string(), v.description('TXID of the input')),
            value: v.pipe(v.number(), v.description('Value of input in NEBL satoshi')),
            vout: v.pipe(v.number(), v.description('output index')),
          }),
        ),
      ),
      v.description('Array of transaction inputs'),
    ),
    vout: v.pipe(
      v.array(
        v.partial(
          v.object({
            blockheight: v.pipe(v.number(), v.description('Blockheight of this transaction')),
            n: v.pipe(v.number(), v.description('Output index')),
            scriptPubKey: v.partial(
              v.object({
                addresses: v.array(v.string()),
                asm: v.string(),
                hex: v.string(),
                reqSigs: v.number(),
                type: v.string(),
              }),
            ),
            tokens: v.array(
              v.partial(
                v.object({
                  aggregationPolicy: v.pipe(
                    v.string(),
                    v.description('Whether the tokens are aggregatable'),
                  ),
                  amount: v.pipe(v.number(), v.description('Number of tokens')),
                  divisibility: v.pipe(
                    v.number(),
                    v.description('Decimal places the token is divisible to'),
                  ),
                  issueTxid: v.pipe(v.string(), v.description('TXID the token was issued in')),
                  lockStatus: v.pipe(
                    v.boolean(),
                    v.description('Whether issuance of more tokens is locked'),
                  ),
                  tokenId: v.pipe(v.string(), v.description('ID of the token')),
                }),
              ),
            ),
            used: v.pipe(v.boolean(), v.description('Whether this output has now been used')),
            usedBlockheight: v.pipe(
              v.number(),
              v.description('Blockheight this output was used in'),
            ),
            usedTxid: v.pipe(v.string(), v.description('TXID this output was used in')),
            value: v.pipe(v.number(), v.description('Value of the output in NEBL satoshi')),
          }),
        ),
      ),
      v.description('Array of transaction outputs'),
    ),
  }),
)

export type GetTransactionInfoResponse = v.InferOutput<typeof GetTransactionInfoResponseSchema>

export const GetTxResponseSchema = v.partial(
  v.object({
    blockhash: v.pipe(v.string(), v.description('Hash of the block this transaction is in')),
    blockheight: v.pipe(v.number(), v.description('Block height of this transaction')),
    blocktime: v.pipe(v.number(), v.description('Block time of this transaction')),
    confirmations: v.pipe(v.number(), v.description('Number of transaction confirmations')),
    fee: v.pipe(
      v.number(),
      v.description('Total NEBL used as fee for this transcation in satoshis'),
    ),
    fees: v.pipe(v.number(), v.description('Total NEBL used in fees for this transaction')),
    locktime: v.pipe(v.number(), v.description('Transaction locktime')),
    size: v.pipe(v.number(), v.description('Transcation size in bytes')),
    time: v.pipe(v.number(), v.description('Transaction time')),
    totalsent: v.pipe(v.number(), v.description('Total NEBL sent in this transaction in satoshis')),
    txid: v.pipe(v.string(), v.description('TXID of transaction')),
    valueIn: v.pipe(v.number(), v.description('Total NEBL input in this transaction')),
    valueOut: v.pipe(v.number(), v.description('Total NEBL output in this transaction')),
    version: v.pipe(v.number(), v.description('Transaction version')),
    vin: v.pipe(
      v.array(
        v.partial(
          v.object({
            n: v.pipe(v.number(), v.description('input index')),
            scriptSig: v.partial(v.object({ asm: v.string(), hex: v.string() })),
            sequence: v.number(),
            txid: v.pipe(v.string(), v.description('TXID of the input')),
            value: v.pipe(v.number(), v.description('Value of input in NEBL')),
            valueSat: v.pipe(v.number(), v.description('Value of input in NEBL satoshi')),
            vout: v.pipe(v.number(), v.description('output index')),
          }),
        ),
      ),
      v.description('Array of transaction inputs'),
    ),
    vout: v.pipe(
      v.array(
        v.partial(
          v.object({
            blockheight: v.pipe(v.number(), v.description('Blockheight of this transaction')),
            n: v.pipe(v.number(), v.description('Output index')),
            scriptPubKey: v.partial(
              v.object({
                addresses: v.array(v.string()),
                asm: v.string(),
                hex: v.string(),
                reqSigs: v.number(),
                type: v.string(),
              }),
            ),
            used: v.pipe(v.boolean(), v.description('Whether this output has now been used')),
            usedBlockheight: v.pipe(
              v.number(),
              v.description('Blockheight this output was used in'),
            ),
            usedTxid: v.pipe(v.string(), v.description('TXID this output was used in')),
            value: v.pipe(v.number(), v.description('Value of the output in NEBL')),
          }),
        ),
      ),
      v.description('Array of transaction outputs'),
    ),
  }),
)

export type GetTxResponse = v.InferOutput<typeof GetTxResponseSchema>

export const GetTxsResponseSchema = v.pipe(
  v.partial(
    v.object({
      pagesTotal: v.pipe(v.number(), v.description('Number of pages of transactions')),
      txs: v.pipe(v.array(GetTxResponseSchema), v.description('Array of transaction objects')),
    }),
  ),
  v.description('Object containing an array of transaction objects'),
)

export type GetTxsResponse = v.InferOutput<typeof GetTxsResponseSchema>

export const IssueTokenRequestSchema = v.object({
  amount: v.pipe(v.number(), v.description('Number of tokens to issue')),
  divisibility: v.pipe(
    v.number(),
    v.description('Number of decimal places the token should be divisble by (0-7)'),
  ),
  fee: v.pipe(
    v.number(),
    v.description('Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)'),
  ),
  flags: v.optional(
    v.pipe(
      v.partial(
        v.object({
          splitChange: v.pipe(
            v.boolean(),
            v.description(
              'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
            ),
          ),
        }),
      ),
      v.description('Object representing flags that potentialy modify this transaction'),
    ),
  ),
  issueAddress: v.pipe(v.string(), v.description('Address issuing the token')),
  metadata: v.optional(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('Long name or description of token (ex. Nibble)'),
          ),
          encryptions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  format: v.pipe(v.string(), v.description('key format (pem or der)')),
                  key: v.pipe(v.string(), v.description('userData key to encrypt')),
                  pubkey: v.pipe(v.string(), v.description('RSA public key used for encryption')),
                  type: v.pipe(v.string(), v.description('pkcs1 or pkcs8')),
                }),
              ),
            ),
            v.description('Array of encryption instruction objects for encrypting userData'),
          ),
          issuer: v.pipe(v.string(), v.description('Name of token issuer')),
          rules: v.pipe(
            v.partial(
              v.object({
                expiration: v.pipe(
                  v.partial(
                    v.object({
                      locked: v.pipe(
                        v.boolean(),
                        v.description('Whether this rule can be modified in future transactions'),
                      ),
                      validUntil: v.pipe(v.number(), v.description('Blockheight at wh')),
                    }),
                  ),
                  v.description('Object describing expiration rules of the token'),
                ),
                fees: v.partial(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            address: v.pipe(
                              v.string(),
                              v.description('Address fee is auto sent to'),
                            ),
                            tokenId: v.pipe(
                              v.string(),
                              v.description(
                                'How fee should be paid, either with a tokenId, or with NEBL if null',
                              ),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description(
                                'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Array of objects describing fee rules'),
                    ),
                    locked: v.pipe(
                      v.boolean(),
                      v.description('Whether this rule can be modified in future transactions'),
                    ),
                  }),
                ),
                holders: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.string(),
                          v.description('Address that can hold the token'),
                        ),
                        locked: v.pipe(
                          v.boolean(),
                          v.description('Whether this rule can be modified in future transactions'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of objects describing what addresses can hold the token'),
                ),
              }),
            ),
            v.description('Object describing token rules'),
          ),
          tokenName: v.pipe(
            v.string(),
            v.description('Token Symbol it will be identified by (ex. NIBBL)'),
          ),
          urls: v.array(
            v.partial(
              v.object({
                dataHash: v.pipe(
                  v.string(),
                  v.description('Hash of data at the URL, used for verification'),
                ),
                mimeType: v.pipe(v.string(), v.description('mimeType of URL content')),
                name: v.pipe(v.string(), v.description('Name of the URL')),
                url: v.pipe(v.string(), v.description('Actual URL')),
              }),
            ),
          ),
          userData: v.pipe(
            v.partial(
              v.object({
                meta: v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
              }),
            ),
            v.description('Metadata set by user on token'),
          ),
        }),
      ),
      v.description('Object representing all metadata at token issuance'),
    ),
  ),
  reissuable: v.pipe(v.boolean(), v.description('whether the token should be reissuable')),
  transfer: v.array(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('Address to send the amount of issued tokens to'),
        ),
        amount: v.number(),
      }),
    ),
  ),
})

export type IssueTokenRequest = v.InferOutput<typeof IssueTokenRequestSchema>

export const IssueTokenResponseSchema = v.partial(
  v.object({
    tokenId: v.pipe(v.string(), v.description('TokenId of the to be issued token')),
    txHex: v.pipe(
      v.string(),
      v.description('Unsigned, raw transaction hex of the transaction to issue the token'),
    ),
  }),
)

export type IssueTokenResponse = v.InferOutput<typeof IssueTokenResponseSchema>

export const RpcRequestSchema = v.object({
  id: v.pipe(
    v.optional(v.string(), 'neblio-apis'),
    v.description('Identifier of RCP caller'),
    v.metadata({ examples: ['neblio-apis'] }),
  ),
  jsonrpc: v.pipe(
    v.optional(v.string(), '1.0'),
    v.description('JSON-RPC version'),
    v.metadata({ examples: ['1.0'] }),
  ),
  method: v.pipe(
    v.string(),
    v.description('Name of the Neblio RPC method to call'),
    v.metadata({ examples: ['getstakinginfo'] }),
  ),
  params: v.pipe(
    v.array(v.string()),
    v.description('Array of string params that should be passed to the RPC method.'),
    v.metadata({ examples: [[]] }),
  ),
})

export type RpcRequest = v.InferOutput<typeof RpcRequestSchema>

export const RpcResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.object({}), v.description('Object containing any error information.')),
      id: v.pipe(v.string(), v.description('Identifier of RCP caller')),
      result: v.pipe(v.object({}), v.description('Object containing the response output.')),
    }),
  ),
  v.description('Object containing the JSON response from the Neblio node.'),
)

export type RpcResponse = v.InferOutput<typeof RpcResponseSchema>

export const SendTokenRequestSchema = v.object({
  fee: v.pipe(
    v.number(),
    v.description('Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)'),
  ),
  flags: v.optional(
    v.pipe(
      v.partial(
        v.object({
          splitChange: v.pipe(
            v.boolean(),
            v.description(
              'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
            ),
          ),
        }),
      ),
      v.description('Object representing flags that potentialy modify this transaction'),
    ),
  ),
  from: v.optional(
    v.pipe(v.array(v.string()), v.description('Array of addresses to send the token from')),
  ),
  metadata: v.optional(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('Long name or description of token (ex. Nibble)'),
          ),
          encryptions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  format: v.pipe(v.string(), v.description('key format (pem or der)')),
                  key: v.pipe(v.string(), v.description('userData key to encrypt')),
                  pubkey: v.pipe(v.string(), v.description('RSA public key used for encryption')),
                  type: v.pipe(v.string(), v.description('pkcs1 or pkcs8')),
                }),
              ),
            ),
            v.description('Array of encryption instruction objects for encrypting userData'),
          ),
          issuer: v.pipe(v.string(), v.description('Name of token issuer')),
          rules: v.pipe(
            v.partial(
              v.object({
                expiration: v.pipe(
                  v.partial(
                    v.object({
                      locked: v.pipe(
                        v.boolean(),
                        v.description('Whether this rule can be modified in future transactions'),
                      ),
                      validUntil: v.pipe(v.number(), v.description('Blockheight at wh')),
                    }),
                  ),
                  v.description('Object describing expiration rules of the token'),
                ),
                fees: v.partial(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            address: v.pipe(
                              v.string(),
                              v.description('Address fee is auto sent to'),
                            ),
                            tokenId: v.pipe(
                              v.string(),
                              v.description(
                                'How fee should be paid, either with a tokenId, or with NEBL if null',
                              ),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description(
                                'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Array of objects describing fee rules'),
                    ),
                    locked: v.pipe(
                      v.boolean(),
                      v.description('Whether this rule can be modified in future transactions'),
                    ),
                  }),
                ),
                holders: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.string(),
                          v.description('Address that can hold the token'),
                        ),
                        locked: v.pipe(
                          v.boolean(),
                          v.description('Whether this rule can be modified in future transactions'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of objects describing what addresses can hold the token'),
                ),
              }),
            ),
            v.description('Object describing token rules'),
          ),
          tokenName: v.pipe(
            v.string(),
            v.description('Token Symbol it will be identified by (ex. NIBBL)'),
          ),
          urls: v.array(
            v.partial(
              v.object({
                dataHash: v.pipe(
                  v.string(),
                  v.description('Hash of data at the URL, used for verification'),
                ),
                mimeType: v.pipe(v.string(), v.description('mimeType of URL content')),
                name: v.pipe(v.string(), v.description('Name of the URL')),
                url: v.pipe(v.string(), v.description('Actual URL')),
              }),
            ),
          ),
          userData: v.pipe(
            v.partial(
              v.object({
                meta: v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
              }),
            ),
            v.description('Metadata set by user on token'),
          ),
        }),
      ),
      v.description('Object representing all metadata at token issuance'),
    ),
  ),
  sendutxo: v.optional(
    v.pipe(v.array(v.string()), v.description('Array of UTXOs to send the token from')),
  ),
  to: v.array(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description('Address to transfer tokens to')),
        amount: v.pipe(v.number(), v.description('Number of tokens to send')),
        tokenId: v.pipe(v.string(), v.description('ID of token we are sending')),
      }),
    ),
  ),
})

export type SendTokenRequest = v.InferOutput<typeof SendTokenRequestSchema>

export const SendTokenResponseSchema = v.partial(
  v.object({
    multisigOutputs: v.pipe(
      v.array(v.number()),
      v.description('Array of indexes of multisig outputs'),
    ),
    ntp1OutputIndexes: v.pipe(
      v.array(v.number()),
      v.description('Array of indexes transfering NTP1 tokens'),
    ),
    txHex: v.pipe(
      v.string(),
      v.description('Unsigned, raw transaction hex of the transaction to send the token'),
    ),
  }),
)

export type SendTokenResponse = v.InferOutput<typeof SendTokenResponseSchema>

export const SendTxRequestSchema = v.object({
  rawtx: v.pipe(v.string(), v.description('Signed raw tx hex to broadcast')),
})

export type SendTxRequest = v.InferOutput<typeof SendTxRequestSchema>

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

export const postHandler = defineHandler({ json: RpcRequestSchema, response: RpcResponseSchema })

export const getInsAddrAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressResponseSchema,
})

export const getInsAddrAddressBalanceHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressBalanceResponseSchema,
})

export const getInsAddrAddressTotalReceivedHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressTotalReceivedResponseSchema,
})

export const getInsAddrAddressTotalSentHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressTotalSentResponseSchema,
})

export const getInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressUnconfirmedBalanceResponseSchema,
})

export const getInsAddrAddressUtxoHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressUtxosResponseSchema,
})

export const getInsBlockIndexBlockindexHandler = defineHandler({
  param: v.object({
    blockindex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: GetBlockIndexResponseSchema,
})

export const getInsBlockBlockhashHandler = defineHandler({
  param: v.object({ blockhash: v.string() }),
  response: GetBlockResponseSchema,
})

export const getInsRawtxTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetRawTxResponseSchema,
})

export const getInsStatusHandler = defineHandler({
  query: v.partial(v.object({ q: v.string() })),
  response: GetStatusResponseSchema,
})

export const getInsSyncHandler = defineHandler({ response: GetSyncResponseSchema })

export const postInsTxSendHandler = defineHandler({
  json: SendTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const getInsTxTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetTxResponseSchema,
})

export const getInsTxsHandler = defineHandler({
  query: v.partial(
    v.object({
      address: v.string(),
      block: v.string(),
      pageNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTxsResponseSchema,
})

export const getNtp1AddressinfoAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressInfoResponseSchema,
})

export const postNtp1BroadcastHandler = defineHandler({
  json: BroadcastTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const postNtp1BurntokenHandler = defineHandler({
  json: BurnTokenRequestSchema,
  response: BurnTokenResponseSchema,
})

export const postNtp1IssueHandler = defineHandler({
  json: IssueTokenRequestSchema,
  response: IssueTokenResponseSchema,
})

export const postNtp1SendtokenHandler = defineHandler({
  json: SendTokenRequestSchema,
  response: SendTokenResponseSchema,
})

export const getNtp1StakeholdersTokenidHandler = defineHandler({
  param: v.object({ tokenid: v.string() }),
  response: GetTokenHoldersResponseSchema,
})

export const getNtp1TokenidTokensymbolHandler = defineHandler({
  param: v.object({ tokensymbol: v.string() }),
  response: GetTokenIdResponseSchema,
})

export const getNtp1TokenmetadataTokenidHandler = defineHandler({
  param: v.object({ tokenid: v.string() }),
  query: v.partial(
    v.object({
      verbosity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTokenMetadataResponseSchema,
})

export const getNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: v.object({ tokenid: v.string(), utxo: v.string() }),
  query: v.partial(
    v.object({
      verbosity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTokenMetadataResponseSchema,
})

export const getNtp1TransactioninfoTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetTransactionInfoResponseSchema,
})

export const getTestnetFaucetHandler = defineHandler({
  query: v.object({
    address: v.string(),
    amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: GetFaucetResponseSchema,
})

export const getTestnetInsAddrAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressResponseSchema,
})

export const getTestnetInsAddrAddressBalanceHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressBalanceResponseSchema,
})

export const getTestnetInsAddrAddressTotalReceivedHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressTotalReceivedResponseSchema,
})

export const getTestnetInsAddrAddressTotalSentHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressTotalSentResponseSchema,
})

export const getTestnetInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressUnconfirmedBalanceResponseSchema,
})

export const getTestnetInsAddrAddressUtxoHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressUtxosResponseSchema,
})

export const getTestnetInsBlockIndexBlockindexHandler = defineHandler({
  param: v.object({
    blockindex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: GetBlockIndexResponseSchema,
})

export const getTestnetInsBlockBlockhashHandler = defineHandler({
  param: v.object({ blockhash: v.string() }),
  response: GetBlockResponseSchema,
})

export const getTestnetInsRawtxTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetRawTxResponseSchema,
})

export const getTestnetInsStatusHandler = defineHandler({
  query: v.partial(v.object({ q: v.string() })),
  response: GetStatusResponseSchema,
})

export const getTestnetInsSyncHandler = defineHandler({ response: GetSyncResponseSchema })

export const postTestnetInsTxSendHandler = defineHandler({
  json: SendTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const getTestnetInsTxTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetTxResponseSchema,
})

export const getTestnetInsTxsHandler = defineHandler({
  query: v.partial(
    v.object({
      address: v.string(),
      block: v.string(),
      pageNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTxsResponseSchema,
})

export const getTestnetNtp1AddressinfoAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAddressInfoResponseSchema,
})

export const postTestnetNtp1BroadcastHandler = defineHandler({
  json: BroadcastTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const postTestnetNtp1BurntokenHandler = defineHandler({
  json: BurnTokenRequestSchema,
  response: BurnTokenResponseSchema,
})

export const postTestnetNtp1IssueHandler = defineHandler({
  json: IssueTokenRequestSchema,
  response: IssueTokenResponseSchema,
})

export const postTestnetNtp1SendtokenHandler = defineHandler({
  json: SendTokenRequestSchema,
  response: SendTokenResponseSchema,
})

export const getTestnetNtp1StakeholdersTokenidHandler = defineHandler({
  param: v.object({ tokenid: v.string() }),
  response: GetTokenHoldersResponseSchema,
})

export const getTestnetNtp1TokenidTokensymbolHandler = defineHandler({
  param: v.object({ tokensymbol: v.string() }),
  response: GetTokenIdResponseSchema,
})

export const getTestnetNtp1TokenmetadataTokenidHandler = defineHandler({
  param: v.object({ tokenid: v.string() }),
  query: v.partial(
    v.object({
      verbosity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTokenMetadataResponseSchema,
})

export const getTestnetNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: v.object({ tokenid: v.string(), utxo: v.string() }),
  query: v.partial(
    v.object({
      verbosity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: GetTokenMetadataResponseSchema,
})

export const getTestnetNtp1TransactioninfoTxidHandler = defineHandler({
  param: v.object({ txid: v.string() }),
  response: GetTransactionInfoResponseSchema,
})
