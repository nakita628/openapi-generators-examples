import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fields?': 'string',
  'message?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const BroadcastTxRequestSchema = type({
  txHex: type('string').describe('Signed raw tx hex to broadcast'),
})

export type BroadcastTxRequest = typeof BroadcastTxRequestSchema.infer

export const BroadcastTxResponseSchema = type({
  'txid?': type('string').describe('Txid of successfully broadcasted transaction'),
})

export type BroadcastTxResponse = typeof BroadcastTxResponseSchema.infer

export const BurnTokenRequestSchema = type({
  burn: type(
    type({
      'amount?': type('number').describe('Amount of tokens to burn'),
      'tokenId?': type('string').describe('Unique token id we are burning'),
    }),
  )
    .array()
    .describe('Array of objects representing tokens to be burned'),
  fee: type('number').describe(
    'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  ),
  'from?': type('string[]').describe('Array of addresses to send the token from'),
  'transfer?': type(
    type({
      'address?': type('string').describe('Address to transfer tokens to'),
      'amount?': type('number').describe('Number of tokens to send'),
      'tokenId?': type('string').describe('ID of token we are sending'),
    }),
  ).array(),
})

export type BurnTokenRequest = typeof BurnTokenRequestSchema.infer

export const BurnTokenResponseSchema = type({
  'multisigOutputs?': type('number[]').describe('Array of indexes of multisig outputs'),
  'ntp1OutputIndexes?': type('number[]').describe('Array of indexes transfering NTP1 tokens'),
  'txHex?': type('string').describe(
    'Unsigned, raw transaction hex of the transaction to burn the token',
  ),
})

export type BurnTokenResponse = typeof BurnTokenResponseSchema.infer

export const GetAddressBalanceResponseSchema = type('number').describe(
  'Address balance in satoshis',
)

export type GetAddressBalanceResponse = typeof GetAddressBalanceResponseSchema.infer

export const GetAddressInfoResponseSchema = type({
  'address?': type('string').describe('The Neblio Address'),
  'utxos?': type(
    type({
      'blockheight?': type('number').describe('Blockheight of the UTXO'),
      'blocktime?': type('number').describe('Blocktime of the UTXO'),
      'index?': type('number').describe('Index of the UTXO at this address'),
      'scriptPubKey?': type({}).describe('Object representing the scruptPubKey of the UTXO'),
      'tokens?': type(
        type({
          'aggregationPolicy?': type('string').describe(
            'Whether the tokens can be aggregated together',
          ),
          'amount?': type('number').describe('Number of Tokens'),
          'divisibility?': type('number').describe('Decimal places the token is divisible to'),
          'issueTxid?': type('string').describe('TXID the token originally was issued in'),
          'lockStatus?': type('boolean').describe(
            'Whether the token is locked, preventing more from being issued',
          ),
          'tokenId?': type('string').describe('Unique NTP1 identifier for this token'),
        }),
      )
        .array()
        .describe('Array of NTP1 tokens in this UTXO.'),
      'txid?': type('string').describe('Txid of this UTXO'),
      'used?': type('boolean').describe('Whether the UTXO has been used'),
      'value?': type('number').describe('Value of the UTXO in NEBL satoshi'),
    }),
  )
    .array()
    .describe('Array of UTXOs held at this address.'),
})

export type GetAddressInfoResponse = typeof GetAddressInfoResponseSchema.infer

export const GetAddressResponseSchema = type({
  'addrStr?': type('string').describe('Address in string form'),
  'balance?': type('number').describe('NEBL balance'),
  'balanceSat?': type('number').describe('NEBL balance in satoshis'),
  'totalReceived?': type('number').describe('Total NEBL received'),
  'totalReceivedSat?': type('number').describe('Total NEBL received in satoshis'),
  'totalSent?': type('number').describe('Total NEBL sent'),
  'totalSentSat?': type('number').describe('Total NEBL sent satoshis'),
  'transactions?': type('string[]').describe('Array of transaction ids for this address'),
  'txAppearances?': type('number').describe('Number of transactions for this address'),
  'unconfirmedBalance?': type('number').describe('Unconfirmed NEBL balance'),
  'unconfirmedBalanceSat?': type('number').describe('Unconfirmed NEBL balance in satoshis'),
  'unconfirmedTxAppearances?': type('number').describe(
    'Number of unconfirmed transactions for this address',
  ),
})

export type GetAddressResponse = typeof GetAddressResponseSchema.infer

export const GetAddressTotalReceivedResponseSchema = type('number').describe(
  'Address total received in satoshis',
)

export type GetAddressTotalReceivedResponse = typeof GetAddressTotalReceivedResponseSchema.infer

export const GetAddressTotalSentResponseSchema = type('number').describe(
  'Address total sent in satoshis',
)

export type GetAddressTotalSentResponse = typeof GetAddressTotalSentResponseSchema.infer

export const GetAddressUnconfirmedBalanceResponseSchema = type('number').describe(
  'Address unconfirmed balance in satoshis',
)

export type GetAddressUnconfirmedBalanceResponse =
  typeof GetAddressUnconfirmedBalanceResponseSchema.infer

export const GetAddressUtxosResponseSchema = type(
  type({
    'address?': type('string').describe('Address'),
    'amount?': type('number').describe('NEBL amount'),
    'confirmations?': type('number').describe('Number of confirmations'),
    'scriptPubKey?': type('string').describe('scriptPubKey'),
    'ts?': type('number').describe('Timestamp'),
    'txid?': type('string').describe('Transaction ID'),
    'vout?': type('number').describe('vout'),
  }),
)
  .array()
  .describe("Array of objects representing this address' UTXOs")

export type GetAddressUtxosResponse = typeof GetAddressUtxosResponseSchema.infer

export const GetBlockIndexResponseSchema = type({
  'blockHash?': type('string').describe('Hash of the requested block'),
})

export type GetBlockIndexResponse = typeof GetBlockIndexResponseSchema.infer

export const GetBlockResponseSchema = type({
  'bits?': type('string').describe('Block bits'),
  'confirmations?': type('number').describe('Number of confirmations block has'),
  'difficulty?': type('number').describe('Block difficulty'),
  'hash?': type('string').describe('Block hash'),
  'height?': type('number').describe('Block height'),
  'merkleroot?': type('string').describe('Merkleroot of block'),
  'nextblockhash?': type('string').describe('Hash of the next block on the chain'),
  'nonce?': type('number').describe('Block nonce'),
  'previousblockhash?': type('string').describe('Hash of the previous block on the chain'),
  'reward?': type('number').describe('Number of NEBL awarded in this block'),
  'size?': type('number').describe('Block size in bytes'),
  'time?': type('number').describe('Block time relative to epoch'),
  'tx?': type('string[]').describe('Array of tx ids in the block'),
  'version?': type('number').describe('Block version'),
})

export type GetBlockResponse = typeof GetBlockResponseSchema.infer

export const GetFaucetResponseSchema = type({
  'data?': type({ 'txId?': type('string').describe('TXID of a successful withdrawal') }),
  'status?': type('string').describe('Whether the withdrawal was successful'),
})

export type GetFaucetResponse = typeof GetFaucetResponseSchema.infer

export const GetRawTxResponseSchema = type({
  'rawtx?': type('string').describe('Raw hex representing the transaction'),
})

export type GetRawTxResponse = typeof GetRawTxResponseSchema.infer

export const GetStatusResponseSchema = type({}).describe(
  'Depending on the function called, the structure and information contained in this object will vary',
)

export type GetStatusResponse = typeof GetStatusResponseSchema.infer

export const GetSyncResponseSchema = type({
  'blockChainHeight?': type('number').describe('Current blockchain height'),
  'error?': type('string').describe('Recent sync error messages'),
  'height?': type('number').describe('Height node is synced to'),
  'status?': type('string').describe('Current sync status'),
  'syncPercentage?': type('number').describe('Current sync percentage'),
  'type?': type('string').describe('Node type'),
}).describe('Object containing node sync status')

export type GetSyncResponse = typeof GetSyncResponseSchema.infer

export const GetTokenHoldersResponseSchema = type({
  'aggregationPolicy?': type('string').describe('Whether the tokesn are aggregatable'),
  'divibility?': type('number').describe('How many decimal points the token is divisble to'),
  'holders?': type(type({ 'address?': 'string', 'amount?': 'number' })).array(),
  'lockStatus?': type('boolean').describe('Whether new issuances of this token are locked'),
  'someUtxo?': type('string').describe('A UTXO of this token'),
  'tokenId?': type('string').describe('TokenId of the token'),
})

export type GetTokenHoldersResponse = typeof GetTokenHoldersResponseSchema.infer

export const GetTokenIdResponseSchema = type({
  'tokenId?': type('string').describe('Unique ID of the token'),
  'tokenName?': type('string').describe('String representing the token Symbol'),
})

export type GetTokenIdResponse = typeof GetTokenIdResponseSchema.infer

export const GetTokenMetadataResponseSchema = type({
  'aggregationPolicy?': type('string').describe('Whether the tokens are aggregatable'),
  'divisibility?': type('number').describe('Decimal places the token is divisible to'),
  'firstBlock?': type('number').describe('Block number token was issued in'),
  'initialIssuanceAmount?': type('number').describe('Total tokens issued in initial issuance'),
  'issuanceTxid?': type('string').describe('TXID the token was issued with'),
  'issueAddress?': type('string').describe('Address that issued the tokens'),
  'lockStatus?': type('boolean').describe('Whether issuance of more tokens is locked'),
  'metadataOfIssuance?': type({
    'data?': type({
      'description?': type('string').describe('Token description'),
      'issuer?': type('string').describe('Name of token issuer'),
      'tokenName?': type('string').describe('Token symbol'),
      'userData?': type({
        'meta?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
      }).describe('Metadata set by user on token'),
    }),
  }).describe('Metadata set at issuance'),
  'metadataOfUtxo?': type({
    'userData?': type({ 'meta?': type(type({})).array() }).describe(
      'Metadata set by user on token for UTXO',
    ),
  }).describe('Metadata set for UTXO'),
  'numOfBurns?': type('number').describe('Number of times tokens have been burned'),
  'numOfHolders?': type('number').describe('Total number of addresses this token is held at'),
  'numOfIssuance?': type('number').describe('Total number of times this token has been issued'),
  'numOfTransfers?': type('number').describe('Total number of transactions of this token'),
  'someUtxo?': type('string').describe('Example UTXO containing this token.'),
  'tokenId?': type('string').describe('ID of the token'),
  'totalSupply?': type('number').describe('Total number of tokens in supply'),
})

export type GetTokenMetadataResponse = typeof GetTokenMetadataResponseSchema.infer

export const GetTransactionInfoResponseSchema = type({
  'blockhash?': type('string').describe('Hash of the block this transaction is in'),
  'blockheight?': type('number').describe('Block height of this transaction'),
  'blocktime?': type('number').describe('Block time of this transaction'),
  'confirmations?': type('number').describe('Number of transaction confirmations'),
  'fee?': type('number').describe('Total NEBL used as fee for this transcation in satoshis'),
  'hex?': type('string').describe('Transaction in raw hex'),
  'locktime?': type('number').describe('Transaction locktime'),
  'time?': type('number').describe('Transaction time'),
  'totalsent?': type('number').describe('Total NEBL sent in this transaction in satoshis'),
  'txid?': type('string').describe('TXID of transaction'),
  'version?': type('number').describe('Transaction version'),
  'vin?': type(
    type({
      'previousOutput?': type({
        'addresses?': 'string[]',
        'asm?': 'string',
        'hex?': 'string',
        'reqSigs?': 'number',
        'type?': 'string',
      }),
      'scriptSig?': type({ 'asm?': 'string', 'hex?': 'string' }),
      'sequence?': 'number',
      'tokens?': type(
        type({
          'aggregationPolicy?': type('string').describe('Whether the tokens are aggregatable'),
          'amount?': type('number').describe('Number of tokens'),
          'divisibility?': type('number').describe('Decimal places the token is divisible to'),
          'issueTxid?': type('string').describe('TXID the token was issued in'),
          'lockStatus?': type('boolean').describe('Whether issuance of more tokens is locked'),
          'tokenId?': type('string').describe('ID of the token'),
        }),
      ).array(),
      'txid?': type('string').describe('TXID of the input'),
      'value?': type('number').describe('Value of input in NEBL satoshi'),
      'vout?': type('number').describe('output index'),
    }),
  )
    .array()
    .describe('Array of transaction inputs'),
  'vout?': type(
    type({
      'blockheight?': type('number').describe('Blockheight of this transaction'),
      'n?': type('number').describe('Output index'),
      'scriptPubKey?': type({
        'addresses?': 'string[]',
        'asm?': 'string',
        'hex?': 'string',
        'reqSigs?': 'number',
        'type?': 'string',
      }),
      'tokens?': type(
        type({
          'aggregationPolicy?': type('string').describe('Whether the tokens are aggregatable'),
          'amount?': type('number').describe('Number of tokens'),
          'divisibility?': type('number').describe('Decimal places the token is divisible to'),
          'issueTxid?': type('string').describe('TXID the token was issued in'),
          'lockStatus?': type('boolean').describe('Whether issuance of more tokens is locked'),
          'tokenId?': type('string').describe('ID of the token'),
        }),
      ).array(),
      'used?': type('boolean').describe('Whether this output has now been used'),
      'usedBlockheight?': type('number').describe('Blockheight this output was used in'),
      'usedTxid?': type('string').describe('TXID this output was used in'),
      'value?': type('number').describe('Value of the output in NEBL satoshi'),
    }),
  )
    .array()
    .describe('Array of transaction outputs'),
})

export type GetTransactionInfoResponse = typeof GetTransactionInfoResponseSchema.infer

export const GetTxResponseSchema = type({
  'blockhash?': type('string').describe('Hash of the block this transaction is in'),
  'blockheight?': type('number').describe('Block height of this transaction'),
  'blocktime?': type('number').describe('Block time of this transaction'),
  'confirmations?': type('number').describe('Number of transaction confirmations'),
  'fee?': type('number').describe('Total NEBL used as fee for this transcation in satoshis'),
  'fees?': type('number').describe('Total NEBL used in fees for this transaction'),
  'locktime?': type('number').describe('Transaction locktime'),
  'size?': type('number').describe('Transcation size in bytes'),
  'time?': type('number').describe('Transaction time'),
  'totalsent?': type('number').describe('Total NEBL sent in this transaction in satoshis'),
  'txid?': type('string').describe('TXID of transaction'),
  'valueIn?': type('number').describe('Total NEBL input in this transaction'),
  'valueOut?': type('number').describe('Total NEBL output in this transaction'),
  'version?': type('number').describe('Transaction version'),
  'vin?': type(
    type({
      'n?': type('number').describe('input index'),
      'scriptSig?': type({ 'asm?': 'string', 'hex?': 'string' }),
      'sequence?': 'number',
      'txid?': type('string').describe('TXID of the input'),
      'value?': type('number').describe('Value of input in NEBL'),
      'valueSat?': type('number').describe('Value of input in NEBL satoshi'),
      'vout?': type('number').describe('output index'),
    }),
  )
    .array()
    .describe('Array of transaction inputs'),
  'vout?': type(
    type({
      'blockheight?': type('number').describe('Blockheight of this transaction'),
      'n?': type('number').describe('Output index'),
      'scriptPubKey?': type({
        'addresses?': 'string[]',
        'asm?': 'string',
        'hex?': 'string',
        'reqSigs?': 'number',
        'type?': 'string',
      }),
      'used?': type('boolean').describe('Whether this output has now been used'),
      'usedBlockheight?': type('number').describe('Blockheight this output was used in'),
      'usedTxid?': type('string').describe('TXID this output was used in'),
      'value?': type('number').describe('Value of the output in NEBL'),
    }),
  )
    .array()
    .describe('Array of transaction outputs'),
})

export type GetTxResponse = typeof GetTxResponseSchema.infer

export const GetTxsResponseSchema = type({
  'pagesTotal?': type('number').describe('Number of pages of transactions'),
  'txs?': type(GetTxResponseSchema).array().describe('Array of transaction objects'),
}).describe('Object containing an array of transaction objects')

export type GetTxsResponse = typeof GetTxsResponseSchema.infer

export const IssueTokenRequestSchema = type({
  amount: type('number').describe('Number of tokens to issue'),
  divisibility: type('number').describe(
    'Number of decimal places the token should be divisble by (0-7)',
  ),
  fee: type('number').describe(
    'Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)',
  ),
  'flags?': type({
    'splitChange?': type('boolean').describe(
      'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
    ),
  }).describe('Object representing flags that potentialy modify this transaction'),
  issueAddress: type('string').describe('Address issuing the token'),
  'metadata?': type({
    'description?': type('string').describe('Long name or description of token (ex. Nibble)'),
    'encryptions?': type(
      type({
        'format?': type('string').describe('key format (pem or der)'),
        'key?': type('string').describe('userData key to encrypt'),
        'pubkey?': type('string').describe('RSA public key used for encryption'),
        'type?': type('string').describe('pkcs1 or pkcs8'),
      }),
    )
      .array()
      .describe('Array of encryption instruction objects for encrypting userData'),
    'issuer?': type('string').describe('Name of token issuer'),
    'rules?': type({
      'expiration?': type({
        'locked?': type('boolean').describe(
          'Whether this rule can be modified in future transactions',
        ),
        'validUntil?': type('number').describe('Blockheight at wh'),
      }).describe('Object describing expiration rules of the token'),
      'fees?': type({
        'items?': type(
          type({
            'address?': type('string').describe('Address fee is auto sent to'),
            'tokenId?': type('string').describe(
              'How fee should be paid, either with a tokenId, or with NEBL if null',
            ),
            'value?': type('string').describe(
              'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
            ),
          }),
        )
          .array()
          .describe('Array of objects describing fee rules'),
        'locked?': type('boolean').describe(
          'Whether this rule can be modified in future transactions',
        ),
      }),
      'holders?': type(
        type({
          'address?': type('string').describe('Address that can hold the token'),
          'locked?': type('boolean').describe(
            'Whether this rule can be modified in future transactions',
          ),
        }),
      )
        .array()
        .describe('Array of objects describing what addresses can hold the token'),
    }).describe('Object describing token rules'),
    'tokenName?': type('string').describe('Token Symbol it will be identified by (ex. NIBBL)'),
    'urls?': type(
      type({
        'dataHash?': type('string').describe('Hash of data at the URL, used for verification'),
        'mimeType?': type('string').describe('mimeType of URL content'),
        'name?': type('string').describe('Name of the URL'),
        'url?': type('string').describe('Actual URL'),
      }),
    ).array(),
    'userData?': type({
      'meta?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
    }).describe('Metadata set by user on token'),
  }).describe('Object representing all metadata at token issuance'),
  reissuable: type('boolean').describe('whether the token should be reissuable'),
  transfer: type(
    type({
      'address?': type('string').describe('Address to send the amount of issued tokens to'),
      'amount?': 'number',
    }),
  ).array(),
})

export type IssueTokenRequest = typeof IssueTokenRequestSchema.infer

export const IssueTokenResponseSchema = type({
  'tokenId?': type('string').describe('TokenId of the to be issued token'),
  'txHex?': type('string').describe(
    'Unsigned, raw transaction hex of the transaction to issue the token',
  ),
})

export type IssueTokenResponse = typeof IssueTokenResponseSchema.infer

export const RpcRequestSchema = type({
  id: type('string').describe('Identifier of RCP caller'),
  jsonrpc: type('string').describe('JSON-RPC version'),
  method: type('string').describe('Name of the Neblio RPC method to call'),
  params: type('string[]').describe(
    'Array of string params that should be passed to the RPC method.',
  ),
})

export type RpcRequest = typeof RpcRequestSchema.infer

export const RpcResponseSchema = type({
  'error?': type({}).describe('Object containing any error information.'),
  'id?': type('string').describe('Identifier of RCP caller'),
  'result?': type({}).describe('Object containing the response output.'),
}).describe('Object containing the JSON response from the Neblio node.')

export type RpcResponse = typeof RpcResponseSchema.infer

export const SendTokenRequestSchema = type({
  fee: type('number').describe(
    'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  ),
  'flags?': type({
    'splitChange?': type('boolean').describe(
      'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
    ),
  }).describe('Object representing flags that potentialy modify this transaction'),
  'from?': type('string[]').describe('Array of addresses to send the token from'),
  'metadata?': type({
    'description?': type('string').describe('Long name or description of token (ex. Nibble)'),
    'encryptions?': type(
      type({
        'format?': type('string').describe('key format (pem or der)'),
        'key?': type('string').describe('userData key to encrypt'),
        'pubkey?': type('string').describe('RSA public key used for encryption'),
        'type?': type('string').describe('pkcs1 or pkcs8'),
      }),
    )
      .array()
      .describe('Array of encryption instruction objects for encrypting userData'),
    'issuer?': type('string').describe('Name of token issuer'),
    'rules?': type({
      'expiration?': type({
        'locked?': type('boolean').describe(
          'Whether this rule can be modified in future transactions',
        ),
        'validUntil?': type('number').describe('Blockheight at wh'),
      }).describe('Object describing expiration rules of the token'),
      'fees?': type({
        'items?': type(
          type({
            'address?': type('string').describe('Address fee is auto sent to'),
            'tokenId?': type('string').describe(
              'How fee should be paid, either with a tokenId, or with NEBL if null',
            ),
            'value?': type('string').describe(
              'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
            ),
          }),
        )
          .array()
          .describe('Array of objects describing fee rules'),
        'locked?': type('boolean').describe(
          'Whether this rule can be modified in future transactions',
        ),
      }),
      'holders?': type(
        type({
          'address?': type('string').describe('Address that can hold the token'),
          'locked?': type('boolean').describe(
            'Whether this rule can be modified in future transactions',
          ),
        }),
      )
        .array()
        .describe('Array of objects describing what addresses can hold the token'),
    }).describe('Object describing token rules'),
    'tokenName?': type('string').describe('Token Symbol it will be identified by (ex. NIBBL)'),
    'urls?': type(
      type({
        'dataHash?': type('string').describe('Hash of data at the URL, used for verification'),
        'mimeType?': type('string').describe('mimeType of URL content'),
        'name?': type('string').describe('Name of the URL'),
        'url?': type('string').describe('Actual URL'),
      }),
    ).array(),
    'userData?': type({
      'meta?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
    }).describe('Metadata set by user on token'),
  }).describe('Object representing all metadata at token issuance'),
  'sendutxo?': type('string[]').describe('Array of UTXOs to send the token from'),
  to: type(
    type({
      'address?': type('string').describe('Address to transfer tokens to'),
      'amount?': type('number').describe('Number of tokens to send'),
      'tokenId?': type('string').describe('ID of token we are sending'),
    }),
  ).array(),
})

export type SendTokenRequest = typeof SendTokenRequestSchema.infer

export const SendTokenResponseSchema = type({
  'multisigOutputs?': type('number[]').describe('Array of indexes of multisig outputs'),
  'ntp1OutputIndexes?': type('number[]').describe('Array of indexes transfering NTP1 tokens'),
  'txHex?': type('string').describe(
    'Unsigned, raw transaction hex of the transaction to send the token',
  ),
})

export type SendTokenResponse = typeof SendTokenResponseSchema.infer

export const SendTxRequestSchema = type({
  rawtx: type('string').describe('Signed raw tx hex to broadcast'),
})

export type SendTxRequest = typeof SendTxRequestSchema.infer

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
  json: { '~standard': RpcRequestSchema['~standard'] },
  response: { '~standard': RpcResponseSchema['~standard'] },
})

export const getInsAddrAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressResponseSchema['~standard'] },
})

export const getInsAddrAddressBalanceHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressBalanceResponseSchema['~standard'] },
})

export const getInsAddrAddressTotalReceivedHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressTotalReceivedResponseSchema['~standard'] },
})

export const getInsAddrAddressTotalSentHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressTotalSentResponseSchema['~standard'] },
})

export const getInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressUnconfirmedBalanceResponseSchema['~standard'] },
})

export const getInsAddrAddressUtxoHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressUtxosResponseSchema['~standard'] },
})

export const getInsBlockIndexBlockindexHandler = defineHandler({
  param: {
    '~standard': type({
      blockindex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetBlockIndexResponseSchema['~standard'] },
})

export const getInsBlockBlockhashHandler = defineHandler({
  param: { '~standard': type({ blockhash: 'string' })['~standard'] },
  response: { '~standard': GetBlockResponseSchema['~standard'] },
})

export const getInsRawtxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetRawTxResponseSchema['~standard'] },
})

export const getInsStatusHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
  response: { '~standard': GetStatusResponseSchema['~standard'] },
})

export const getInsSyncHandler = defineHandler({
  response: { '~standard': GetSyncResponseSchema['~standard'] },
})

export const postInsTxSendHandler = defineHandler({
  json: { '~standard': SendTxRequestSchema['~standard'] },
  response: { '~standard': BroadcastTxResponseSchema['~standard'] },
})

export const getInsTxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetTxResponseSchema['~standard'] },
})

export const getInsTxsHandler = defineHandler({
  query: {
    '~standard': type({
      'address?': 'string',
      'block?': 'string',
      'pageNum?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTxsResponseSchema['~standard'] },
})

export const getNtp1AddressinfoAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressInfoResponseSchema['~standard'] },
})

export const postNtp1BroadcastHandler = defineHandler({
  json: { '~standard': BroadcastTxRequestSchema['~standard'] },
  response: { '~standard': BroadcastTxResponseSchema['~standard'] },
})

export const postNtp1BurntokenHandler = defineHandler({
  json: { '~standard': BurnTokenRequestSchema['~standard'] },
  response: { '~standard': BurnTokenResponseSchema['~standard'] },
})

export const postNtp1IssueHandler = defineHandler({
  json: { '~standard': IssueTokenRequestSchema['~standard'] },
  response: { '~standard': IssueTokenResponseSchema['~standard'] },
})

export const postNtp1SendtokenHandler = defineHandler({
  json: { '~standard': SendTokenRequestSchema['~standard'] },
  response: { '~standard': SendTokenResponseSchema['~standard'] },
})

export const getNtp1StakeholdersTokenidHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string' })['~standard'] },
  response: { '~standard': GetTokenHoldersResponseSchema['~standard'] },
})

export const getNtp1TokenidTokensymbolHandler = defineHandler({
  param: { '~standard': type({ tokensymbol: 'string' })['~standard'] },
  response: { '~standard': GetTokenIdResponseSchema['~standard'] },
})

export const getNtp1TokenmetadataTokenidHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'verbosity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTokenMetadataResponseSchema['~standard'] },
})

export const getNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string', utxo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'verbosity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTokenMetadataResponseSchema['~standard'] },
})

export const getNtp1TransactioninfoTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetTransactionInfoResponseSchema['~standard'] },
})

export const getTestnetFaucetHandler = defineHandler({
  query: {
    '~standard': type({
      address: 'string',
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetFaucetResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressBalanceHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressBalanceResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressTotalReceivedHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressTotalReceivedResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressTotalSentHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressTotalSentResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressUnconfirmedBalanceResponseSchema['~standard'] },
})

export const getTestnetInsAddrAddressUtxoHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressUtxosResponseSchema['~standard'] },
})

export const getTestnetInsBlockIndexBlockindexHandler = defineHandler({
  param: {
    '~standard': type({
      blockindex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetBlockIndexResponseSchema['~standard'] },
})

export const getTestnetInsBlockBlockhashHandler = defineHandler({
  param: { '~standard': type({ blockhash: 'string' })['~standard'] },
  response: { '~standard': GetBlockResponseSchema['~standard'] },
})

export const getTestnetInsRawtxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetRawTxResponseSchema['~standard'] },
})

export const getTestnetInsStatusHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
  response: { '~standard': GetStatusResponseSchema['~standard'] },
})

export const getTestnetInsSyncHandler = defineHandler({
  response: { '~standard': GetSyncResponseSchema['~standard'] },
})

export const postTestnetInsTxSendHandler = defineHandler({
  json: { '~standard': SendTxRequestSchema['~standard'] },
  response: { '~standard': BroadcastTxResponseSchema['~standard'] },
})

export const getTestnetInsTxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetTxResponseSchema['~standard'] },
})

export const getTestnetInsTxsHandler = defineHandler({
  query: {
    '~standard': type({
      'address?': 'string',
      'block?': 'string',
      'pageNum?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTxsResponseSchema['~standard'] },
})

export const getTestnetNtp1AddressinfoAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAddressInfoResponseSchema['~standard'] },
})

export const postTestnetNtp1BroadcastHandler = defineHandler({
  json: { '~standard': BroadcastTxRequestSchema['~standard'] },
  response: { '~standard': BroadcastTxResponseSchema['~standard'] },
})

export const postTestnetNtp1BurntokenHandler = defineHandler({
  json: { '~standard': BurnTokenRequestSchema['~standard'] },
  response: { '~standard': BurnTokenResponseSchema['~standard'] },
})

export const postTestnetNtp1IssueHandler = defineHandler({
  json: { '~standard': IssueTokenRequestSchema['~standard'] },
  response: { '~standard': IssueTokenResponseSchema['~standard'] },
})

export const postTestnetNtp1SendtokenHandler = defineHandler({
  json: { '~standard': SendTokenRequestSchema['~standard'] },
  response: { '~standard': SendTokenResponseSchema['~standard'] },
})

export const getTestnetNtp1StakeholdersTokenidHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string' })['~standard'] },
  response: { '~standard': GetTokenHoldersResponseSchema['~standard'] },
})

export const getTestnetNtp1TokenidTokensymbolHandler = defineHandler({
  param: { '~standard': type({ tokensymbol: 'string' })['~standard'] },
  response: { '~standard': GetTokenIdResponseSchema['~standard'] },
})

export const getTestnetNtp1TokenmetadataTokenidHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'verbosity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTokenMetadataResponseSchema['~standard'] },
})

export const getTestnetNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: { '~standard': type({ tokenid: 'string', utxo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'verbosity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': GetTokenMetadataResponseSchema['~standard'] },
})

export const getTestnetNtp1TransactioninfoTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': GetTransactionInfoResponseSchema['~standard'] },
})
