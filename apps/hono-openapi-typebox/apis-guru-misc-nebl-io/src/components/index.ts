import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    fields: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const BroadcastTxRequestSchema = Type.Object(
  { txHex: Type.String({ description: 'Signed raw tx hex to broadcast' }) },
  { ref: 'broadcastTxRequest' },
)

export type BroadcastTxRequest = Static<typeof BroadcastTxRequestSchema>

export const BroadcastTxResponseSchema = Type.Object(
  {
    txid: Type.Optional(
      Type.String({ description: 'Txid of successfully broadcasted transaction' }),
    ),
  },
  { ref: 'broadcastTxResponse' },
)

export type BroadcastTxResponse = Static<typeof BroadcastTxResponseSchema>

export const BurnTokenRequestSchema = Type.Object(
  {
    burn: Type.Array(
      Type.Object({
        amount: Type.Optional(Type.Number({ description: 'Amount of tokens to burn' })),
        tokenId: Type.Optional(Type.String({ description: 'Unique token id we are burning' })),
      }),
      { description: 'Array of objects representing tokens to be burned' },
    ),
    fee: Type.Number({
      description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
    }),
    from: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of addresses to send the token from' }),
    ),
    transfer: Type.Optional(
      Type.Array(
        Type.Object({
          address: Type.Optional(Type.String({ description: 'Address to transfer tokens to' })),
          amount: Type.Optional(Type.Number({ description: 'Number of tokens to send' })),
          tokenId: Type.Optional(Type.String({ description: 'ID of token we are sending' })),
        }),
      ),
    ),
  },
  { ref: 'burnTokenRequest' },
)

export type BurnTokenRequest = Static<typeof BurnTokenRequestSchema>

export const BurnTokenResponseSchema = Type.Object(
  {
    multisigOutputs: Type.Optional(
      Type.Array(Type.Number(), { description: 'Array of indexes of multisig outputs' }),
    ),
    ntp1OutputIndexes: Type.Optional(
      Type.Array(Type.Number(), { description: 'Array of indexes transfering NTP1 tokens' }),
    ),
    txHex: Type.Optional(
      Type.String({
        description: 'Unsigned, raw transaction hex of the transaction to burn the token',
      }),
    ),
  },
  { ref: 'burnTokenResponse' },
)

export type BurnTokenResponse = Static<typeof BurnTokenResponseSchema>

export const GetAddressBalanceResponseSchema = Type.Number({
  ref: 'getAddressBalanceResponse',
  description: 'Address balance in satoshis',
})

export type GetAddressBalanceResponse = Static<typeof GetAddressBalanceResponseSchema>

export const GetAddressInfoResponseSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'The Neblio Address' })),
    utxos: Type.Optional(
      Type.Array(
        Type.Object({
          blockheight: Type.Optional(Type.Number({ description: 'Blockheight of the UTXO' })),
          blocktime: Type.Optional(Type.Number({ description: 'Blocktime of the UTXO' })),
          index: Type.Optional(Type.Number({ description: 'Index of the UTXO at this address' })),
          scriptPubKey: Type.Optional(
            Type.Object({}, { description: 'Object representing the scruptPubKey of the UTXO' }),
          ),
          tokens: Type.Optional(
            Type.Array(
              Type.Object({
                aggregationPolicy: Type.Optional(
                  Type.String({ description: 'Whether the tokens can be aggregated together' }),
                ),
                amount: Type.Optional(Type.Number({ description: 'Number of Tokens' })),
                divisibility: Type.Optional(
                  Type.Number({ description: 'Decimal places the token is divisible to' }),
                ),
                issueTxid: Type.Optional(
                  Type.String({ description: 'TXID the token originally was issued in' }),
                ),
                lockStatus: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the token is locked, preventing more from being issued',
                  }),
                ),
                tokenId: Type.Optional(
                  Type.String({ description: 'Unique NTP1 identifier for this token' }),
                ),
              }),
              { description: 'Array of NTP1 tokens in this UTXO.' },
            ),
          ),
          txid: Type.Optional(Type.String({ description: 'Txid of this UTXO' })),
          used: Type.Optional(Type.Boolean({ description: 'Whether the UTXO has been used' })),
          value: Type.Optional(Type.Number({ description: 'Value of the UTXO in NEBL satoshi' })),
        }),
        { description: 'Array of UTXOs held at this address.' },
      ),
    ),
  },
  { ref: 'getAddressInfoResponse' },
)

export type GetAddressInfoResponse = Static<typeof GetAddressInfoResponseSchema>

export const GetAddressResponseSchema = Type.Object(
  {
    addrStr: Type.Optional(Type.String({ description: 'Address in string form' })),
    balance: Type.Optional(Type.Number({ description: 'NEBL balance' })),
    balanceSat: Type.Optional(Type.Number({ description: 'NEBL balance in satoshis' })),
    totalReceived: Type.Optional(Type.Number({ description: 'Total NEBL received' })),
    totalReceivedSat: Type.Optional(
      Type.Number({ description: 'Total NEBL received in satoshis' }),
    ),
    totalSent: Type.Optional(Type.Number({ description: 'Total NEBL sent' })),
    totalSentSat: Type.Optional(Type.Number({ description: 'Total NEBL sent satoshis' })),
    transactions: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of transaction ids for this address' }),
    ),
    txAppearances: Type.Optional(
      Type.Number({ description: 'Number of transactions for this address' }),
    ),
    unconfirmedBalance: Type.Optional(Type.Number({ description: 'Unconfirmed NEBL balance' })),
    unconfirmedBalanceSat: Type.Optional(
      Type.Number({ description: 'Unconfirmed NEBL balance in satoshis' }),
    ),
    unconfirmedTxAppearances: Type.Optional(
      Type.Number({ description: 'Number of unconfirmed transactions for this address' }),
    ),
  },
  { ref: 'getAddressResponse' },
)

export type GetAddressResponse = Static<typeof GetAddressResponseSchema>

export const GetAddressTotalReceivedResponseSchema = Type.Number({
  ref: 'getAddressTotalReceivedResponse',
  description: 'Address total received in satoshis',
})

export type GetAddressTotalReceivedResponse = Static<typeof GetAddressTotalReceivedResponseSchema>

export const GetAddressTotalSentResponseSchema = Type.Number({
  ref: 'getAddressTotalSentResponse',
  description: 'Address total sent in satoshis',
})

export type GetAddressTotalSentResponse = Static<typeof GetAddressTotalSentResponseSchema>

export const GetAddressUnconfirmedBalanceResponseSchema = Type.Number({
  ref: 'getAddressUnconfirmedBalanceResponse',
  description: 'Address unconfirmed balance in satoshis',
})

export type GetAddressUnconfirmedBalanceResponse = Static<
  typeof GetAddressUnconfirmedBalanceResponseSchema
>

export const GetAddressUtxosResponseSchema = Type.Array(
  Type.Object({
    address: Type.Optional(Type.String({ description: 'Address' })),
    amount: Type.Optional(Type.Number({ description: 'NEBL amount' })),
    confirmations: Type.Optional(Type.Number({ description: 'Number of confirmations' })),
    scriptPubKey: Type.Optional(Type.String({ description: 'scriptPubKey' })),
    ts: Type.Optional(Type.Number({ description: 'Timestamp' })),
    txid: Type.Optional(Type.String({ description: 'Transaction ID' })),
    vout: Type.Optional(Type.Number({ description: 'vout' })),
  }),
  {
    ref: 'getAddressUtxosResponse',
    description: "Array of objects representing this address' UTXOs",
  },
)

export type GetAddressUtxosResponse = Static<typeof GetAddressUtxosResponseSchema>

export const GetBlockIndexResponseSchema = Type.Object(
  { blockHash: Type.Optional(Type.String({ description: 'Hash of the requested block' })) },
  { ref: 'getBlockIndexResponse' },
)

export type GetBlockIndexResponse = Static<typeof GetBlockIndexResponseSchema>

export const GetBlockResponseSchema = Type.Object(
  {
    bits: Type.Optional(Type.String({ description: 'Block bits' })),
    confirmations: Type.Optional(Type.Number({ description: 'Number of confirmations block has' })),
    difficulty: Type.Optional(Type.Number({ description: 'Block difficulty' })),
    hash: Type.Optional(Type.String({ description: 'Block hash' })),
    height: Type.Optional(Type.Number({ description: 'Block height' })),
    merkleroot: Type.Optional(Type.String({ description: 'Merkleroot of block' })),
    nextblockhash: Type.Optional(
      Type.String({ description: 'Hash of the next block on the chain' }),
    ),
    nonce: Type.Optional(Type.Number({ description: 'Block nonce' })),
    previousblockhash: Type.Optional(
      Type.String({ description: 'Hash of the previous block on the chain' }),
    ),
    reward: Type.Optional(Type.Number({ description: 'Number of NEBL awarded in this block' })),
    size: Type.Optional(Type.Number({ description: 'Block size in bytes' })),
    time: Type.Optional(Type.Number({ description: 'Block time relative to epoch' })),
    tx: Type.Optional(Type.Array(Type.String(), { description: 'Array of tx ids in the block' })),
    version: Type.Optional(Type.Number({ description: 'Block version' })),
  },
  { ref: 'getBlockResponse' },
)

export type GetBlockResponse = Static<typeof GetBlockResponseSchema>

export const GetFaucetResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        txId: Type.Optional(Type.String({ description: 'TXID of a successful withdrawal' })),
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Whether the withdrawal was successful' })),
  },
  { ref: 'getFaucetResponse' },
)

export type GetFaucetResponse = Static<typeof GetFaucetResponseSchema>

export const GetRawTxResponseSchema = Type.Object(
  { rawtx: Type.Optional(Type.String({ description: 'Raw hex representing the transaction' })) },
  { ref: 'getRawTxResponse' },
)

export type GetRawTxResponse = Static<typeof GetRawTxResponseSchema>

export const GetStatusResponseSchema = Type.Object(
  {},
  {
    ref: 'getStatusResponse',
    description:
      'Depending on the function called, the structure and information contained in this object will vary',
  },
)

export type GetStatusResponse = Static<typeof GetStatusResponseSchema>

export const GetSyncResponseSchema = Type.Object(
  {
    blockChainHeight: Type.Optional(Type.Number({ description: 'Current blockchain height' })),
    error: Type.Optional(Type.String({ description: 'Recent sync error messages' })),
    height: Type.Optional(Type.Number({ description: 'Height node is synced to' })),
    status: Type.Optional(Type.String({ description: 'Current sync status' })),
    syncPercentage: Type.Optional(Type.Number({ description: 'Current sync percentage' })),
    type: Type.Optional(Type.String({ description: 'Node type' })),
  },
  { ref: 'getSyncResponse', description: 'Object containing node sync status' },
)

export type GetSyncResponse = Static<typeof GetSyncResponseSchema>

export const GetTokenHoldersResponseSchema = Type.Object(
  {
    aggregationPolicy: Type.Optional(
      Type.String({ description: 'Whether the tokesn are aggregatable' }),
    ),
    divibility: Type.Optional(
      Type.Number({ description: 'How many decimal points the token is divisble to' }),
    ),
    holders: Type.Optional(
      Type.Array(
        Type.Object({
          address: Type.Optional(Type.String()),
          amount: Type.Optional(Type.Number()),
        }),
      ),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({ description: 'Whether new issuances of this token are locked' }),
    ),
    someUtxo: Type.Optional(Type.String({ description: 'A UTXO of this token' })),
    tokenId: Type.Optional(Type.String({ description: 'TokenId of the token' })),
  },
  { ref: 'getTokenHoldersResponse' },
)

export type GetTokenHoldersResponse = Static<typeof GetTokenHoldersResponseSchema>

export const GetTokenIdResponseSchema = Type.Object(
  {
    tokenId: Type.Optional(Type.String({ description: 'Unique ID of the token' })),
    tokenName: Type.Optional(Type.String({ description: 'String representing the token Symbol' })),
  },
  { ref: 'getTokenIdResponse' },
)

export type GetTokenIdResponse = Static<typeof GetTokenIdResponseSchema>

export const GetTokenMetadataResponseSchema = Type.Object(
  {
    aggregationPolicy: Type.Optional(
      Type.String({ description: 'Whether the tokens are aggregatable' }),
    ),
    divisibility: Type.Optional(
      Type.Number({ description: 'Decimal places the token is divisible to' }),
    ),
    firstBlock: Type.Optional(Type.Number({ description: 'Block number token was issued in' })),
    initialIssuanceAmount: Type.Optional(
      Type.Number({ description: 'Total tokens issued in initial issuance' }),
    ),
    issuanceTxid: Type.Optional(Type.String({ description: 'TXID the token was issued with' })),
    issueAddress: Type.Optional(Type.String({ description: 'Address that issued the tokens' })),
    lockStatus: Type.Optional(
      Type.Boolean({ description: 'Whether issuance of more tokens is locked' }),
    ),
    metadataOfIssuance: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Object({
              description: Type.Optional(Type.String({ description: 'Token description' })),
              issuer: Type.Optional(Type.String({ description: 'Name of token issuer' })),
              tokenName: Type.Optional(Type.String({ description: 'Token symbol' })),
              userData: Type.Optional(
                Type.Object(
                  {
                    meta: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  },
                  { description: 'Metadata set by user on token' },
                ),
              ),
            }),
          ),
        },
        { description: 'Metadata set at issuance' },
      ),
    ),
    metadataOfUtxo: Type.Optional(
      Type.Object(
        {
          userData: Type.Optional(
            Type.Object(
              { meta: Type.Optional(Type.Array(Type.Object({}))) },
              { description: 'Metadata set by user on token for UTXO' },
            ),
          ),
        },
        { description: 'Metadata set for UTXO' },
      ),
    ),
    numOfBurns: Type.Optional(
      Type.Number({ description: 'Number of times tokens have been burned' }),
    ),
    numOfHolders: Type.Optional(
      Type.Number({ description: 'Total number of addresses this token is held at' }),
    ),
    numOfIssuance: Type.Optional(
      Type.Number({ description: 'Total number of times this token has been issued' }),
    ),
    numOfTransfers: Type.Optional(
      Type.Number({ description: 'Total number of transactions of this token' }),
    ),
    someUtxo: Type.Optional(Type.String({ description: 'Example UTXO containing this token.' })),
    tokenId: Type.Optional(Type.String({ description: 'ID of the token' })),
    totalSupply: Type.Optional(Type.Number({ description: 'Total number of tokens in supply' })),
  },
  { ref: 'getTokenMetadataResponse' },
)

export type GetTokenMetadataResponse = Static<typeof GetTokenMetadataResponseSchema>

export const GetTransactionInfoResponseSchema = Type.Object(
  {
    blockhash: Type.Optional(
      Type.String({ description: 'Hash of the block this transaction is in' }),
    ),
    blockheight: Type.Optional(Type.Number({ description: 'Block height of this transaction' })),
    blocktime: Type.Optional(Type.Number({ description: 'Block time of this transaction' })),
    confirmations: Type.Optional(
      Type.Number({ description: 'Number of transaction confirmations' }),
    ),
    fee: Type.Optional(
      Type.Number({ description: 'Total NEBL used as fee for this transcation in satoshis' }),
    ),
    hex: Type.Optional(Type.String({ description: 'Transaction in raw hex' })),
    locktime: Type.Optional(Type.Number({ description: 'Transaction locktime' })),
    time: Type.Optional(Type.Number({ description: 'Transaction time' })),
    totalsent: Type.Optional(
      Type.Number({ description: 'Total NEBL sent in this transaction in satoshis' }),
    ),
    txid: Type.Optional(Type.String({ description: 'TXID of transaction' })),
    version: Type.Optional(Type.Number({ description: 'Transaction version' })),
    vin: Type.Optional(
      Type.Array(
        Type.Object({
          previousOutput: Type.Optional(
            Type.Object({
              addresses: Type.Optional(Type.Array(Type.String())),
              asm: Type.Optional(Type.String()),
              hex: Type.Optional(Type.String()),
              reqSigs: Type.Optional(Type.Number()),
              type: Type.Optional(Type.String()),
            }),
          ),
          scriptSig: Type.Optional(
            Type.Object({ asm: Type.Optional(Type.String()), hex: Type.Optional(Type.String()) }),
          ),
          sequence: Type.Optional(Type.Number()),
          tokens: Type.Optional(
            Type.Array(
              Type.Object({
                aggregationPolicy: Type.Optional(
                  Type.String({ description: 'Whether the tokens are aggregatable' }),
                ),
                amount: Type.Optional(Type.Number({ description: 'Number of tokens' })),
                divisibility: Type.Optional(
                  Type.Number({ description: 'Decimal places the token is divisible to' }),
                ),
                issueTxid: Type.Optional(
                  Type.String({ description: 'TXID the token was issued in' }),
                ),
                lockStatus: Type.Optional(
                  Type.Boolean({ description: 'Whether issuance of more tokens is locked' }),
                ),
                tokenId: Type.Optional(Type.String({ description: 'ID of the token' })),
              }),
            ),
          ),
          txid: Type.Optional(Type.String({ description: 'TXID of the input' })),
          value: Type.Optional(Type.Number({ description: 'Value of input in NEBL satoshi' })),
          vout: Type.Optional(Type.Number({ description: 'output index' })),
        }),
        { description: 'Array of transaction inputs' },
      ),
    ),
    vout: Type.Optional(
      Type.Array(
        Type.Object({
          blockheight: Type.Optional(
            Type.Number({ description: 'Blockheight of this transaction' }),
          ),
          n: Type.Optional(Type.Number({ description: 'Output index' })),
          scriptPubKey: Type.Optional(
            Type.Object({
              addresses: Type.Optional(Type.Array(Type.String())),
              asm: Type.Optional(Type.String()),
              hex: Type.Optional(Type.String()),
              reqSigs: Type.Optional(Type.Number()),
              type: Type.Optional(Type.String()),
            }),
          ),
          tokens: Type.Optional(
            Type.Array(
              Type.Object({
                aggregationPolicy: Type.Optional(
                  Type.String({ description: 'Whether the tokens are aggregatable' }),
                ),
                amount: Type.Optional(Type.Number({ description: 'Number of tokens' })),
                divisibility: Type.Optional(
                  Type.Number({ description: 'Decimal places the token is divisible to' }),
                ),
                issueTxid: Type.Optional(
                  Type.String({ description: 'TXID the token was issued in' }),
                ),
                lockStatus: Type.Optional(
                  Type.Boolean({ description: 'Whether issuance of more tokens is locked' }),
                ),
                tokenId: Type.Optional(Type.String({ description: 'ID of the token' })),
              }),
            ),
          ),
          used: Type.Optional(
            Type.Boolean({ description: 'Whether this output has now been used' }),
          ),
          usedBlockheight: Type.Optional(
            Type.Number({ description: 'Blockheight this output was used in' }),
          ),
          usedTxid: Type.Optional(Type.String({ description: 'TXID this output was used in' })),
          value: Type.Optional(Type.Number({ description: 'Value of the output in NEBL satoshi' })),
        }),
        { description: 'Array of transaction outputs' },
      ),
    ),
  },
  { ref: 'getTransactionInfoResponse' },
)

export type GetTransactionInfoResponse = Static<typeof GetTransactionInfoResponseSchema>

export const GetTxResponseSchema = Type.Object(
  {
    blockhash: Type.Optional(
      Type.String({ description: 'Hash of the block this transaction is in' }),
    ),
    blockheight: Type.Optional(Type.Number({ description: 'Block height of this transaction' })),
    blocktime: Type.Optional(Type.Number({ description: 'Block time of this transaction' })),
    confirmations: Type.Optional(
      Type.Number({ description: 'Number of transaction confirmations' }),
    ),
    fee: Type.Optional(
      Type.Number({ description: 'Total NEBL used as fee for this transcation in satoshis' }),
    ),
    fees: Type.Optional(
      Type.Number({ description: 'Total NEBL used in fees for this transaction' }),
    ),
    locktime: Type.Optional(Type.Number({ description: 'Transaction locktime' })),
    size: Type.Optional(Type.Number({ description: 'Transcation size in bytes' })),
    time: Type.Optional(Type.Number({ description: 'Transaction time' })),
    totalsent: Type.Optional(
      Type.Number({ description: 'Total NEBL sent in this transaction in satoshis' }),
    ),
    txid: Type.Optional(Type.String({ description: 'TXID of transaction' })),
    valueIn: Type.Optional(Type.Number({ description: 'Total NEBL input in this transaction' })),
    valueOut: Type.Optional(Type.Number({ description: 'Total NEBL output in this transaction' })),
    version: Type.Optional(Type.Number({ description: 'Transaction version' })),
    vin: Type.Optional(
      Type.Array(
        Type.Object({
          n: Type.Optional(Type.Number({ description: 'input index' })),
          scriptSig: Type.Optional(
            Type.Object({ asm: Type.Optional(Type.String()), hex: Type.Optional(Type.String()) }),
          ),
          sequence: Type.Optional(Type.Number()),
          txid: Type.Optional(Type.String({ description: 'TXID of the input' })),
          value: Type.Optional(Type.Number({ description: 'Value of input in NEBL' })),
          valueSat: Type.Optional(Type.Number({ description: 'Value of input in NEBL satoshi' })),
          vout: Type.Optional(Type.Number({ description: 'output index' })),
        }),
        { description: 'Array of transaction inputs' },
      ),
    ),
    vout: Type.Optional(
      Type.Array(
        Type.Object({
          blockheight: Type.Optional(
            Type.Number({ description: 'Blockheight of this transaction' }),
          ),
          n: Type.Optional(Type.Number({ description: 'Output index' })),
          scriptPubKey: Type.Optional(
            Type.Object({
              addresses: Type.Optional(Type.Array(Type.String())),
              asm: Type.Optional(Type.String()),
              hex: Type.Optional(Type.String()),
              reqSigs: Type.Optional(Type.Number()),
              type: Type.Optional(Type.String()),
            }),
          ),
          used: Type.Optional(
            Type.Boolean({ description: 'Whether this output has now been used' }),
          ),
          usedBlockheight: Type.Optional(
            Type.Number({ description: 'Blockheight this output was used in' }),
          ),
          usedTxid: Type.Optional(Type.String({ description: 'TXID this output was used in' })),
          value: Type.Optional(Type.Number({ description: 'Value of the output in NEBL' })),
        }),
        { description: 'Array of transaction outputs' },
      ),
    ),
  },
  { ref: 'getTxResponse' },
)

export type GetTxResponse = Static<typeof GetTxResponseSchema>

export const GetTxsResponseSchema = Type.Object(
  {
    pagesTotal: Type.Optional(Type.Number({ description: 'Number of pages of transactions' })),
    txs: Type.Optional(
      Type.Array(GetTxResponseSchema, { description: 'Array of transaction objects' }),
    ),
  },
  { ref: 'getTxsResponse', description: 'Object containing an array of transaction objects' },
)

export type GetTxsResponse = Static<typeof GetTxsResponseSchema>

export const IssueTokenRequestSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Number of tokens to issue' }),
    divisibility: Type.Number({
      description: 'Number of decimal places the token should be divisble by (0-7)',
    }),
    fee: Type.Number({
      description: 'Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)',
    }),
    flags: Type.Optional(
      Type.Object(
        {
          splitChange: Type.Optional(
            Type.Boolean({
              description:
                'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
            }),
          ),
        },
        { description: 'Object representing flags that potentialy modify this transaction' },
      ),
    ),
    issueAddress: Type.String({ description: 'Address issuing the token' }),
    metadata: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ description: 'Long name or description of token (ex. Nibble)' }),
          ),
          encryptions: Type.Optional(
            Type.Array(
              Type.Object({
                format: Type.Optional(Type.String({ description: 'key format (pem or der)' })),
                key: Type.Optional(Type.String({ description: 'userData key to encrypt' })),
                pubkey: Type.Optional(
                  Type.String({ description: 'RSA public key used for encryption' }),
                ),
                type: Type.Optional(Type.String({ description: 'pkcs1 or pkcs8' })),
              }),
              { description: 'Array of encryption instruction objects for encrypting userData' },
            ),
          ),
          issuer: Type.Optional(Type.String({ description: 'Name of token issuer' })),
          rules: Type.Optional(
            Type.Object(
              {
                expiration: Type.Optional(
                  Type.Object(
                    {
                      locked: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this rule can be modified in future transactions',
                        }),
                      ),
                      validUntil: Type.Optional(Type.Number({ description: 'Blockheight at wh' })),
                    },
                    { description: 'Object describing expiration rules of the token' },
                  ),
                ),
                fees: Type.Optional(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          address: Type.Optional(
                            Type.String({ description: 'Address fee is auto sent to' }),
                          ),
                          tokenId: Type.Optional(
                            Type.String({
                              description:
                                'How fee should be paid, either with a tokenId, or with NEBL if null',
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              description:
                                'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                            }),
                          ),
                        }),
                        { description: 'Array of objects describing fee rules' },
                      ),
                    ),
                    locked: Type.Optional(
                      Type.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                  }),
                ),
                holders: Type.Optional(
                  Type.Array(
                    Type.Object({
                      address: Type.Optional(
                        Type.String({ description: 'Address that can hold the token' }),
                      ),
                      locked: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this rule can be modified in future transactions',
                        }),
                      ),
                    }),
                    {
                      description: 'Array of objects describing what addresses can hold the token',
                    },
                  ),
                ),
              },
              { description: 'Object describing token rules' },
            ),
          ),
          tokenName: Type.Optional(
            Type.String({ description: 'Token Symbol it will be identified by (ex. NIBBL)' }),
          ),
          urls: Type.Optional(
            Type.Array(
              Type.Object({
                dataHash: Type.Optional(
                  Type.String({ description: 'Hash of data at the URL, used for verification' }),
                ),
                mimeType: Type.Optional(Type.String({ description: 'mimeType of URL content' })),
                name: Type.Optional(Type.String({ description: 'Name of the URL' })),
                url: Type.Optional(Type.String({ description: 'Actual URL' })),
              }),
            ),
          ),
          userData: Type.Optional(
            Type.Object(
              {
                meta: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              },
              { description: 'Metadata set by user on token' },
            ),
          ),
        },
        { description: 'Object representing all metadata at token issuance' },
      ),
    ),
    reissuable: Type.Boolean({ description: 'whether the token should be reissuable' }),
    transfer: Type.Array(
      Type.Object({
        address: Type.Optional(
          Type.String({ description: 'Address to send the amount of issued tokens to' }),
        ),
        amount: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'issueTokenRequest' },
)

export type IssueTokenRequest = Static<typeof IssueTokenRequestSchema>

export const IssueTokenResponseSchema = Type.Object(
  {
    tokenId: Type.Optional(Type.String({ description: 'TokenId of the to be issued token' })),
    txHex: Type.Optional(
      Type.String({
        description: 'Unsigned, raw transaction hex of the transaction to issue the token',
      }),
    ),
  },
  { ref: 'issueTokenResponse' },
)

export type IssueTokenResponse = Static<typeof IssueTokenResponseSchema>

export const RpcRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Identifier of RCP caller',
        examples: ['neblio-apis'],
        default: 'neblio-apis',
      }),
    ),
    jsonrpc: Type.Optional(
      Type.String({ description: 'JSON-RPC version', examples: ['1.0'], default: '1.0' }),
    ),
    method: Type.String({
      description: 'Name of the Neblio RPC method to call',
      examples: ['getstakinginfo'],
    }),
    params: Type.Array(Type.String(), {
      description: 'Array of string params that should be passed to the RPC method.',
      examples: [[]],
    }),
  },
  { ref: 'rpcRequest' },
)

export type RpcRequest = Static<typeof RpcRequestSchema>

export const RpcResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({}, { description: 'Object containing any error information.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Identifier of RCP caller' })),
    result: Type.Optional(
      Type.Object({}, { description: 'Object containing the response output.' }),
    ),
  },
  { ref: 'rpcResponse', description: 'Object containing the JSON response from the Neblio node.' },
)

export type RpcResponse = Static<typeof RpcResponseSchema>

export const SendTokenRequestSchema = Type.Object(
  {
    fee: Type.Number({
      description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
    }),
    flags: Type.Optional(
      Type.Object(
        {
          splitChange: Type.Optional(
            Type.Boolean({
              description:
                'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
            }),
          ),
        },
        { description: 'Object representing flags that potentialy modify this transaction' },
      ),
    ),
    from: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of addresses to send the token from' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ description: 'Long name or description of token (ex. Nibble)' }),
          ),
          encryptions: Type.Optional(
            Type.Array(
              Type.Object({
                format: Type.Optional(Type.String({ description: 'key format (pem or der)' })),
                key: Type.Optional(Type.String({ description: 'userData key to encrypt' })),
                pubkey: Type.Optional(
                  Type.String({ description: 'RSA public key used for encryption' }),
                ),
                type: Type.Optional(Type.String({ description: 'pkcs1 or pkcs8' })),
              }),
              { description: 'Array of encryption instruction objects for encrypting userData' },
            ),
          ),
          issuer: Type.Optional(Type.String({ description: 'Name of token issuer' })),
          rules: Type.Optional(
            Type.Object(
              {
                expiration: Type.Optional(
                  Type.Object(
                    {
                      locked: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this rule can be modified in future transactions',
                        }),
                      ),
                      validUntil: Type.Optional(Type.Number({ description: 'Blockheight at wh' })),
                    },
                    { description: 'Object describing expiration rules of the token' },
                  ),
                ),
                fees: Type.Optional(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          address: Type.Optional(
                            Type.String({ description: 'Address fee is auto sent to' }),
                          ),
                          tokenId: Type.Optional(
                            Type.String({
                              description:
                                'How fee should be paid, either with a tokenId, or with NEBL if null',
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              description:
                                'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                            }),
                          ),
                        }),
                        { description: 'Array of objects describing fee rules' },
                      ),
                    ),
                    locked: Type.Optional(
                      Type.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                  }),
                ),
                holders: Type.Optional(
                  Type.Array(
                    Type.Object({
                      address: Type.Optional(
                        Type.String({ description: 'Address that can hold the token' }),
                      ),
                      locked: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this rule can be modified in future transactions',
                        }),
                      ),
                    }),
                    {
                      description: 'Array of objects describing what addresses can hold the token',
                    },
                  ),
                ),
              },
              { description: 'Object describing token rules' },
            ),
          ),
          tokenName: Type.Optional(
            Type.String({ description: 'Token Symbol it will be identified by (ex. NIBBL)' }),
          ),
          urls: Type.Optional(
            Type.Array(
              Type.Object({
                dataHash: Type.Optional(
                  Type.String({ description: 'Hash of data at the URL, used for verification' }),
                ),
                mimeType: Type.Optional(Type.String({ description: 'mimeType of URL content' })),
                name: Type.Optional(Type.String({ description: 'Name of the URL' })),
                url: Type.Optional(Type.String({ description: 'Actual URL' })),
              }),
            ),
          ),
          userData: Type.Optional(
            Type.Object(
              {
                meta: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              },
              { description: 'Metadata set by user on token' },
            ),
          ),
        },
        { description: 'Object representing all metadata at token issuance' },
      ),
    ),
    sendutxo: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of UTXOs to send the token from' }),
    ),
    to: Type.Array(
      Type.Object({
        address: Type.Optional(Type.String({ description: 'Address to transfer tokens to' })),
        amount: Type.Optional(Type.Number({ description: 'Number of tokens to send' })),
        tokenId: Type.Optional(Type.String({ description: 'ID of token we are sending' })),
      }),
    ),
  },
  { ref: 'sendTokenRequest' },
)

export type SendTokenRequest = Static<typeof SendTokenRequestSchema>

export const SendTokenResponseSchema = Type.Object(
  {
    multisigOutputs: Type.Optional(
      Type.Array(Type.Number(), { description: 'Array of indexes of multisig outputs' }),
    ),
    ntp1OutputIndexes: Type.Optional(
      Type.Array(Type.Number(), { description: 'Array of indexes transfering NTP1 tokens' }),
    ),
    txHex: Type.Optional(
      Type.String({
        description: 'Unsigned, raw transaction hex of the transaction to send the token',
      }),
    ),
  },
  { ref: 'sendTokenResponse' },
)

export type SendTokenResponse = Static<typeof SendTokenResponseSchema>

export const SendTxRequestSchema = Type.Object(
  { rawtx: Type.String({ description: 'Signed raw tx hex to broadcast' }) },
  { ref: 'sendTxRequest' },
)

export type SendTxRequest = Static<typeof SendTxRequestSchema>

export const RpcAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const BroadcastTxRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BroadcastTxRequestSchema)) },
  },
  description: 'Object representing a transaction to broadcast',
  required: true,
}
export const BurnTokenRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BurnTokenRequestSchema)) } },
  description: 'Object representing the token to be burned',
  required: true,
}
export const IssueTokenRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IssueTokenRequestSchema)) },
  },
  description: 'Object representing the token to be created',
  required: true,
}
export const SendTokenRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SendTokenRequestSchema)) } },
  description: 'Object representing the token to be sent',
  required: true,
}
export const SendTxRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SendTxRequestSchema)) } },
  description: 'Object representing a transaction to broadcast',
  required: true,
}
