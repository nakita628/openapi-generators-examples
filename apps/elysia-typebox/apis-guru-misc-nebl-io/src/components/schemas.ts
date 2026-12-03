import { t } from 'elysia'

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  fields: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const BroadcastTxRequestSchema = t.Object({
  txHex: t.String({ description: 'Signed raw tx hex to broadcast' }),
})

export const BroadcastTxResponseSchema = t.Object({
  txid: t.Optional(t.String({ description: 'Txid of successfully broadcasted transaction' })),
})

export const BurnTokenRequestSchema = t.Object({
  burn: t.Array(
    t.Object({
      amount: t.Optional(t.Number({ description: 'Amount of tokens to burn' })),
      tokenId: t.Optional(t.String({ description: 'Unique token id we are burning' })),
    }),
    { description: 'Array of objects representing tokens to be burned' },
  ),
  fee: t.Number({
    description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  }),
  from: t.Optional(
    t.Array(t.String(), { description: 'Array of addresses to send the token from' }),
  ),
  transfer: t.Optional(
    t.Array(
      t.Object({
        address: t.Optional(t.String({ description: 'Address to transfer tokens to' })),
        amount: t.Optional(t.Number({ description: 'Number of tokens to send' })),
        tokenId: t.Optional(t.String({ description: 'ID of token we are sending' })),
      }),
    ),
  ),
})

export const BurnTokenResponseSchema = t.Object({
  multisigOutputs: t.Optional(
    t.Array(t.Number(), { description: 'Array of indexes of multisig outputs' }),
  ),
  ntp1OutputIndexes: t.Optional(
    t.Array(t.Number(), { description: 'Array of indexes transfering NTP1 tokens' }),
  ),
  txHex: t.Optional(
    t.String({ description: 'Unsigned, raw transaction hex of the transaction to burn the token' }),
  ),
})

export const GetAddressBalanceResponseSchema = t.Number({
  description: 'Address balance in satoshis',
})

export const GetAddressInfoResponseSchema = t.Object({
  address: t.Optional(t.String({ description: 'The Neblio Address' })),
  utxos: t.Optional(
    t.Array(
      t.Object({
        blockheight: t.Optional(t.Number({ description: 'Blockheight of the UTXO' })),
        blocktime: t.Optional(t.Number({ description: 'Blocktime of the UTXO' })),
        index: t.Optional(t.Number({ description: 'Index of the UTXO at this address' })),
        scriptPubKey: t.Optional(
          t.Object({}, { description: 'Object representing the scruptPubKey of the UTXO' }),
        ),
        tokens: t.Optional(
          t.Array(
            t.Object({
              aggregationPolicy: t.Optional(
                t.String({ description: 'Whether the tokens can be aggregated together' }),
              ),
              amount: t.Optional(t.Number({ description: 'Number of Tokens' })),
              divisibility: t.Optional(
                t.Number({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: t.Optional(
                t.String({ description: 'TXID the token originally was issued in' }),
              ),
              lockStatus: t.Optional(
                t.Boolean({
                  description: 'Whether the token is locked, preventing more from being issued',
                }),
              ),
              tokenId: t.Optional(
                t.String({ description: 'Unique NTP1 identifier for this token' }),
              ),
            }),
            { description: 'Array of NTP1 tokens in this UTXO.' },
          ),
        ),
        txid: t.Optional(t.String({ description: 'Txid of this UTXO' })),
        used: t.Optional(t.Boolean({ description: 'Whether the UTXO has been used' })),
        value: t.Optional(t.Number({ description: 'Value of the UTXO in NEBL satoshi' })),
      }),
      { description: 'Array of UTXOs held at this address.' },
    ),
  ),
})

export const GetAddressResponseSchema = t.Object({
  addrStr: t.Optional(t.String({ description: 'Address in string form' })),
  balance: t.Optional(t.Number({ description: 'NEBL balance' })),
  balanceSat: t.Optional(t.Number({ description: 'NEBL balance in satoshis' })),
  totalReceived: t.Optional(t.Number({ description: 'Total NEBL received' })),
  totalReceivedSat: t.Optional(t.Number({ description: 'Total NEBL received in satoshis' })),
  totalSent: t.Optional(t.Number({ description: 'Total NEBL sent' })),
  totalSentSat: t.Optional(t.Number({ description: 'Total NEBL sent satoshis' })),
  transactions: t.Optional(
    t.Array(t.String(), { description: 'Array of transaction ids for this address' }),
  ),
  txAppearances: t.Optional(t.Number({ description: 'Number of transactions for this address' })),
  unconfirmedBalance: t.Optional(t.Number({ description: 'Unconfirmed NEBL balance' })),
  unconfirmedBalanceSat: t.Optional(
    t.Number({ description: 'Unconfirmed NEBL balance in satoshis' }),
  ),
  unconfirmedTxAppearances: t.Optional(
    t.Number({ description: 'Number of unconfirmed transactions for this address' }),
  ),
})

export const GetAddressTotalReceivedResponseSchema = t.Number({
  description: 'Address total received in satoshis',
})

export const GetAddressTotalSentResponseSchema = t.Number({
  description: 'Address total sent in satoshis',
})

export const GetAddressUnconfirmedBalanceResponseSchema = t.Number({
  description: 'Address unconfirmed balance in satoshis',
})

export const GetAddressUtxosResponseSchema = t.Array(
  t.Object({
    address: t.Optional(t.String({ description: 'Address' })),
    amount: t.Optional(t.Number({ description: 'NEBL amount' })),
    confirmations: t.Optional(t.Number({ description: 'Number of confirmations' })),
    scriptPubKey: t.Optional(t.String({ description: 'scriptPubKey' })),
    ts: t.Optional(t.Number({ description: 'Timestamp' })),
    txid: t.Optional(t.String({ description: 'Transaction ID' })),
    vout: t.Optional(t.Number({ description: 'vout' })),
  }),
  { description: "Array of objects representing this address' UTXOs" },
)

export const GetBlockIndexResponseSchema = t.Object({
  blockHash: t.Optional(t.String({ description: 'Hash of the requested block' })),
})

export const GetBlockResponseSchema = t.Object({
  bits: t.Optional(t.String({ description: 'Block bits' })),
  confirmations: t.Optional(t.Number({ description: 'Number of confirmations block has' })),
  difficulty: t.Optional(t.Number({ description: 'Block difficulty' })),
  hash: t.Optional(t.String({ description: 'Block hash' })),
  height: t.Optional(t.Number({ description: 'Block height' })),
  merkleroot: t.Optional(t.String({ description: 'Merkleroot of block' })),
  nextblockhash: t.Optional(t.String({ description: 'Hash of the next block on the chain' })),
  nonce: t.Optional(t.Number({ description: 'Block nonce' })),
  previousblockhash: t.Optional(
    t.String({ description: 'Hash of the previous block on the chain' }),
  ),
  reward: t.Optional(t.Number({ description: 'Number of NEBL awarded in this block' })),
  size: t.Optional(t.Number({ description: 'Block size in bytes' })),
  time: t.Optional(t.Number({ description: 'Block time relative to epoch' })),
  tx: t.Optional(t.Array(t.String(), { description: 'Array of tx ids in the block' })),
  version: t.Optional(t.Number({ description: 'Block version' })),
})

export const GetFaucetResponseSchema = t.Object({
  data: t.Optional(
    t.Object({ txId: t.Optional(t.String({ description: 'TXID of a successful withdrawal' })) }),
  ),
  status: t.Optional(t.String({ description: 'Whether the withdrawal was successful' })),
})

export const GetRawTxResponseSchema = t.Object({
  rawtx: t.Optional(t.String({ description: 'Raw hex representing the transaction' })),
})

export const GetStatusResponseSchema = t.Object(
  {},
  {
    description:
      'Depending on the function called, the structure and information contained in this object will vary',
  },
)

export const GetSyncResponseSchema = t.Object(
  {
    blockChainHeight: t.Optional(t.Number({ description: 'Current blockchain height' })),
    error: t.Optional(t.String({ description: 'Recent sync error messages' })),
    height: t.Optional(t.Number({ description: 'Height node is synced to' })),
    status: t.Optional(t.String({ description: 'Current sync status' })),
    syncPercentage: t.Optional(t.Number({ description: 'Current sync percentage' })),
    type: t.Optional(t.String({ description: 'Node type' })),
  },
  { description: 'Object containing node sync status' },
)

export const GetTokenHoldersResponseSchema = t.Object({
  aggregationPolicy: t.Optional(t.String({ description: 'Whether the tokesn are aggregatable' })),
  divibility: t.Optional(
    t.Number({ description: 'How many decimal points the token is divisble to' }),
  ),
  holders: t.Optional(
    t.Array(t.Object({ address: t.Optional(t.String()), amount: t.Optional(t.Number()) })),
  ),
  lockStatus: t.Optional(
    t.Boolean({ description: 'Whether new issuances of this token are locked' }),
  ),
  someUtxo: t.Optional(t.String({ description: 'A UTXO of this token' })),
  tokenId: t.Optional(t.String({ description: 'TokenId of the token' })),
})

export const GetTokenIdResponseSchema = t.Object({
  tokenId: t.Optional(t.String({ description: 'Unique ID of the token' })),
  tokenName: t.Optional(t.String({ description: 'String representing the token Symbol' })),
})

export const GetTokenMetadataResponseSchema = t.Object({
  aggregationPolicy: t.Optional(t.String({ description: 'Whether the tokens are aggregatable' })),
  divisibility: t.Optional(t.Number({ description: 'Decimal places the token is divisible to' })),
  firstBlock: t.Optional(t.Number({ description: 'Block number token was issued in' })),
  initialIssuanceAmount: t.Optional(
    t.Number({ description: 'Total tokens issued in initial issuance' }),
  ),
  issuanceTxid: t.Optional(t.String({ description: 'TXID the token was issued with' })),
  issueAddress: t.Optional(t.String({ description: 'Address that issued the tokens' })),
  lockStatus: t.Optional(t.Boolean({ description: 'Whether issuance of more tokens is locked' })),
  metadataOfIssuance: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Object({
            description: t.Optional(t.String({ description: 'Token description' })),
            issuer: t.Optional(t.String({ description: 'Name of token issuer' })),
            tokenName: t.Optional(t.String({ description: 'Token symbol' })),
            userData: t.Optional(
              t.Object(
                {
                  meta: t.Optional(
                    t.Array(
                      t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) }),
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
  metadataOfUtxo: t.Optional(
    t.Object(
      {
        userData: t.Optional(
          t.Object(
            { meta: t.Optional(t.Array(t.Object({}))) },
            { description: 'Metadata set by user on token for UTXO' },
          ),
        ),
      },
      { description: 'Metadata set for UTXO' },
    ),
  ),
  numOfBurns: t.Optional(t.Number({ description: 'Number of times tokens have been burned' })),
  numOfHolders: t.Optional(
    t.Number({ description: 'Total number of addresses this token is held at' }),
  ),
  numOfIssuance: t.Optional(
    t.Number({ description: 'Total number of times this token has been issued' }),
  ),
  numOfTransfers: t.Optional(
    t.Number({ description: 'Total number of transactions of this token' }),
  ),
  someUtxo: t.Optional(t.String({ description: 'Example UTXO containing this token.' })),
  tokenId: t.Optional(t.String({ description: 'ID of the token' })),
  totalSupply: t.Optional(t.Number({ description: 'Total number of tokens in supply' })),
})

export const GetTransactionInfoResponseSchema = t.Object({
  blockhash: t.Optional(t.String({ description: 'Hash of the block this transaction is in' })),
  blockheight: t.Optional(t.Number({ description: 'Block height of this transaction' })),
  blocktime: t.Optional(t.Number({ description: 'Block time of this transaction' })),
  confirmations: t.Optional(t.Number({ description: 'Number of transaction confirmations' })),
  fee: t.Optional(
    t.Number({ description: 'Total NEBL used as fee for this transcation in satoshis' }),
  ),
  hex: t.Optional(t.String({ description: 'Transaction in raw hex' })),
  locktime: t.Optional(t.Number({ description: 'Transaction locktime' })),
  time: t.Optional(t.Number({ description: 'Transaction time' })),
  totalsent: t.Optional(
    t.Number({ description: 'Total NEBL sent in this transaction in satoshis' }),
  ),
  txid: t.Optional(t.String({ description: 'TXID of transaction' })),
  version: t.Optional(t.Number({ description: 'Transaction version' })),
  vin: t.Optional(
    t.Array(
      t.Object({
        previousOutput: t.Optional(
          t.Object({
            addresses: t.Optional(t.Array(t.String())),
            asm: t.Optional(t.String()),
            hex: t.Optional(t.String()),
            reqSigs: t.Optional(t.Number()),
            type: t.Optional(t.String()),
          }),
        ),
        scriptSig: t.Optional(
          t.Object({ asm: t.Optional(t.String()), hex: t.Optional(t.String()) }),
        ),
        sequence: t.Optional(t.Number()),
        tokens: t.Optional(
          t.Array(
            t.Object({
              aggregationPolicy: t.Optional(
                t.String({ description: 'Whether the tokens are aggregatable' }),
              ),
              amount: t.Optional(t.Number({ description: 'Number of tokens' })),
              divisibility: t.Optional(
                t.Number({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: t.Optional(t.String({ description: 'TXID the token was issued in' })),
              lockStatus: t.Optional(
                t.Boolean({ description: 'Whether issuance of more tokens is locked' }),
              ),
              tokenId: t.Optional(t.String({ description: 'ID of the token' })),
            }),
          ),
        ),
        txid: t.Optional(t.String({ description: 'TXID of the input' })),
        value: t.Optional(t.Number({ description: 'Value of input in NEBL satoshi' })),
        vout: t.Optional(t.Number({ description: 'output index' })),
      }),
      { description: 'Array of transaction inputs' },
    ),
  ),
  vout: t.Optional(
    t.Array(
      t.Object({
        blockheight: t.Optional(t.Number({ description: 'Blockheight of this transaction' })),
        n: t.Optional(t.Number({ description: 'Output index' })),
        scriptPubKey: t.Optional(
          t.Object({
            addresses: t.Optional(t.Array(t.String())),
            asm: t.Optional(t.String()),
            hex: t.Optional(t.String()),
            reqSigs: t.Optional(t.Number()),
            type: t.Optional(t.String()),
          }),
        ),
        tokens: t.Optional(
          t.Array(
            t.Object({
              aggregationPolicy: t.Optional(
                t.String({ description: 'Whether the tokens are aggregatable' }),
              ),
              amount: t.Optional(t.Number({ description: 'Number of tokens' })),
              divisibility: t.Optional(
                t.Number({ description: 'Decimal places the token is divisible to' }),
              ),
              issueTxid: t.Optional(t.String({ description: 'TXID the token was issued in' })),
              lockStatus: t.Optional(
                t.Boolean({ description: 'Whether issuance of more tokens is locked' }),
              ),
              tokenId: t.Optional(t.String({ description: 'ID of the token' })),
            }),
          ),
        ),
        used: t.Optional(t.Boolean({ description: 'Whether this output has now been used' })),
        usedBlockheight: t.Optional(
          t.Number({ description: 'Blockheight this output was used in' }),
        ),
        usedTxid: t.Optional(t.String({ description: 'TXID this output was used in' })),
        value: t.Optional(t.Number({ description: 'Value of the output in NEBL satoshi' })),
      }),
      { description: 'Array of transaction outputs' },
    ),
  ),
})

export const GetTxResponseSchema = t.Object({
  blockhash: t.Optional(t.String({ description: 'Hash of the block this transaction is in' })),
  blockheight: t.Optional(t.Number({ description: 'Block height of this transaction' })),
  blocktime: t.Optional(t.Number({ description: 'Block time of this transaction' })),
  confirmations: t.Optional(t.Number({ description: 'Number of transaction confirmations' })),
  fee: t.Optional(
    t.Number({ description: 'Total NEBL used as fee for this transcation in satoshis' }),
  ),
  fees: t.Optional(t.Number({ description: 'Total NEBL used in fees for this transaction' })),
  locktime: t.Optional(t.Number({ description: 'Transaction locktime' })),
  size: t.Optional(t.Number({ description: 'Transcation size in bytes' })),
  time: t.Optional(t.Number({ description: 'Transaction time' })),
  totalsent: t.Optional(
    t.Number({ description: 'Total NEBL sent in this transaction in satoshis' }),
  ),
  txid: t.Optional(t.String({ description: 'TXID of transaction' })),
  valueIn: t.Optional(t.Number({ description: 'Total NEBL input in this transaction' })),
  valueOut: t.Optional(t.Number({ description: 'Total NEBL output in this transaction' })),
  version: t.Optional(t.Number({ description: 'Transaction version' })),
  vin: t.Optional(
    t.Array(
      t.Object({
        n: t.Optional(t.Number({ description: 'input index' })),
        scriptSig: t.Optional(
          t.Object({ asm: t.Optional(t.String()), hex: t.Optional(t.String()) }),
        ),
        sequence: t.Optional(t.Number()),
        txid: t.Optional(t.String({ description: 'TXID of the input' })),
        value: t.Optional(t.Number({ description: 'Value of input in NEBL' })),
        valueSat: t.Optional(t.Number({ description: 'Value of input in NEBL satoshi' })),
        vout: t.Optional(t.Number({ description: 'output index' })),
      }),
      { description: 'Array of transaction inputs' },
    ),
  ),
  vout: t.Optional(
    t.Array(
      t.Object({
        blockheight: t.Optional(t.Number({ description: 'Blockheight of this transaction' })),
        n: t.Optional(t.Number({ description: 'Output index' })),
        scriptPubKey: t.Optional(
          t.Object({
            addresses: t.Optional(t.Array(t.String())),
            asm: t.Optional(t.String()),
            hex: t.Optional(t.String()),
            reqSigs: t.Optional(t.Number()),
            type: t.Optional(t.String()),
          }),
        ),
        used: t.Optional(t.Boolean({ description: 'Whether this output has now been used' })),
        usedBlockheight: t.Optional(
          t.Number({ description: 'Blockheight this output was used in' }),
        ),
        usedTxid: t.Optional(t.String({ description: 'TXID this output was used in' })),
        value: t.Optional(t.Number({ description: 'Value of the output in NEBL' })),
      }),
      { description: 'Array of transaction outputs' },
    ),
  ),
})

export const GetTxsResponseSchema = t.Object(
  {
    pagesTotal: t.Optional(t.Number({ description: 'Number of pages of transactions' })),
    txs: t.Optional(t.Array(GetTxResponseSchema, { description: 'Array of transaction objects' })),
  },
  { description: 'Object containing an array of transaction objects' },
)

export const IssueTokenRequestSchema = t.Object({
  amount: t.Number({ description: 'Number of tokens to issue' }),
  divisibility: t.Number({
    description: 'Number of decimal places the token should be divisble by (0-7)',
  }),
  fee: t.Number({
    description: 'Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)',
  }),
  flags: t.Optional(
    t.Object(
      {
        splitChange: t.Optional(
          t.Boolean({
            description:
              'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
          }),
        ),
      },
      { description: 'Object representing flags that potentialy modify this transaction' },
    ),
  ),
  issueAddress: t.String({ description: 'Address issuing the token' }),
  metadata: t.Optional(
    t.Object(
      {
        description: t.Optional(
          t.String({ description: 'Long name or description of token (ex. Nibble)' }),
        ),
        encryptions: t.Optional(
          t.Array(
            t.Object({
              format: t.Optional(t.String({ description: 'key format (pem or der)' })),
              key: t.Optional(t.String({ description: 'userData key to encrypt' })),
              pubkey: t.Optional(t.String({ description: 'RSA public key used for encryption' })),
              type: t.Optional(t.String({ description: 'pkcs1 or pkcs8' })),
            }),
            { description: 'Array of encryption instruction objects for encrypting userData' },
          ),
        ),
        issuer: t.Optional(t.String({ description: 'Name of token issuer' })),
        rules: t.Optional(
          t.Object(
            {
              expiration: t.Optional(
                t.Object(
                  {
                    locked: t.Optional(
                      t.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                    validUntil: t.Optional(t.Number({ description: 'Blockheight at wh' })),
                  },
                  { description: 'Object describing expiration rules of the token' },
                ),
              ),
              fees: t.Optional(
                t.Object({
                  items: t.Optional(
                    t.Array(
                      t.Object({
                        address: t.Optional(
                          t.String({ description: 'Address fee is auto sent to' }),
                        ),
                        tokenId: t.Optional(
                          t.String({
                            description:
                              'How fee should be paid, either with a tokenId, or with NEBL if null',
                          }),
                        ),
                        value: t.Optional(
                          t.String({
                            description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                          }),
                        ),
                      }),
                      { description: 'Array of objects describing fee rules' },
                    ),
                  ),
                  locked: t.Optional(
                    t.Boolean({
                      description: 'Whether this rule can be modified in future transactions',
                    }),
                  ),
                }),
              ),
              holders: t.Optional(
                t.Array(
                  t.Object({
                    address: t.Optional(
                      t.String({ description: 'Address that can hold the token' }),
                    ),
                    locked: t.Optional(
                      t.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                  }),
                  { description: 'Array of objects describing what addresses can hold the token' },
                ),
              ),
            },
            { description: 'Object describing token rules' },
          ),
        ),
        tokenName: t.Optional(
          t.String({ description: 'Token Symbol it will be identified by (ex. NIBBL)' }),
        ),
        urls: t.Optional(
          t.Array(
            t.Object({
              dataHash: t.Optional(
                t.String({ description: 'Hash of data at the URL, used for verification' }),
              ),
              mimeType: t.Optional(t.String({ description: 'mimeType of URL content' })),
              name: t.Optional(t.String({ description: 'Name of the URL' })),
              url: t.Optional(t.String({ description: 'Actual URL' })),
            }),
          ),
        ),
        userData: t.Optional(
          t.Object(
            {
              meta: t.Optional(
                t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
              ),
            },
            { description: 'Metadata set by user on token' },
          ),
        ),
      },
      { description: 'Object representing all metadata at token issuance' },
    ),
  ),
  reissuable: t.Boolean({ description: 'whether the token should be reissuable' }),
  transfer: t.Array(
    t.Object({
      address: t.Optional(
        t.String({ description: 'Address to send the amount of issued tokens to' }),
      ),
      amount: t.Optional(t.Number()),
    }),
  ),
})

export const IssueTokenResponseSchema = t.Object({
  tokenId: t.Optional(t.String({ description: 'TokenId of the to be issued token' })),
  txHex: t.Optional(
    t.String({
      description: 'Unsigned, raw transaction hex of the transaction to issue the token',
    }),
  ),
})

export const RpcRequestSchema = t.Object({
  id: t.String({
    example: 'neblio-apis',
    description: 'Identifier of RCP caller',
    default: 'neblio-apis',
  }),
  jsonrpc: t.String({ example: '1.0', description: 'JSON-RPC version', default: '1.0' }),
  method: t.String({
    example: 'getstakinginfo',
    description: 'Name of the Neblio RPC method to call',
  }),
  params: t.Array(t.String(), {
    example: [],
    description: 'Array of string params that should be passed to the RPC method.',
  }),
})

export const RpcResponseSchema = t.Object(
  {
    error: t.Optional(t.Object({}, { description: 'Object containing any error information.' })),
    id: t.Optional(t.String({ description: 'Identifier of RCP caller' })),
    result: t.Optional(t.Object({}, { description: 'Object containing the response output.' })),
  },
  { description: 'Object containing the JSON response from the Neblio node.' },
)

export const SendTokenRequestSchema = t.Object({
  fee: t.Number({
    description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
  }),
  flags: t.Optional(
    t.Object(
      {
        splitChange: t.Optional(
          t.Boolean({
            description:
              'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
          }),
        ),
      },
      { description: 'Object representing flags that potentialy modify this transaction' },
    ),
  ),
  from: t.Optional(
    t.Array(t.String(), { description: 'Array of addresses to send the token from' }),
  ),
  metadata: t.Optional(
    t.Object(
      {
        description: t.Optional(
          t.String({ description: 'Long name or description of token (ex. Nibble)' }),
        ),
        encryptions: t.Optional(
          t.Array(
            t.Object({
              format: t.Optional(t.String({ description: 'key format (pem or der)' })),
              key: t.Optional(t.String({ description: 'userData key to encrypt' })),
              pubkey: t.Optional(t.String({ description: 'RSA public key used for encryption' })),
              type: t.Optional(t.String({ description: 'pkcs1 or pkcs8' })),
            }),
            { description: 'Array of encryption instruction objects for encrypting userData' },
          ),
        ),
        issuer: t.Optional(t.String({ description: 'Name of token issuer' })),
        rules: t.Optional(
          t.Object(
            {
              expiration: t.Optional(
                t.Object(
                  {
                    locked: t.Optional(
                      t.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                    validUntil: t.Optional(t.Number({ description: 'Blockheight at wh' })),
                  },
                  { description: 'Object describing expiration rules of the token' },
                ),
              ),
              fees: t.Optional(
                t.Object({
                  items: t.Optional(
                    t.Array(
                      t.Object({
                        address: t.Optional(
                          t.String({ description: 'Address fee is auto sent to' }),
                        ),
                        tokenId: t.Optional(
                          t.String({
                            description:
                              'How fee should be paid, either with a tokenId, or with NEBL if null',
                          }),
                        ),
                        value: t.Optional(
                          t.String({
                            description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                          }),
                        ),
                      }),
                      { description: 'Array of objects describing fee rules' },
                    ),
                  ),
                  locked: t.Optional(
                    t.Boolean({
                      description: 'Whether this rule can be modified in future transactions',
                    }),
                  ),
                }),
              ),
              holders: t.Optional(
                t.Array(
                  t.Object({
                    address: t.Optional(
                      t.String({ description: 'Address that can hold the token' }),
                    ),
                    locked: t.Optional(
                      t.Boolean({
                        description: 'Whether this rule can be modified in future transactions',
                      }),
                    ),
                  }),
                  { description: 'Array of objects describing what addresses can hold the token' },
                ),
              ),
            },
            { description: 'Object describing token rules' },
          ),
        ),
        tokenName: t.Optional(
          t.String({ description: 'Token Symbol it will be identified by (ex. NIBBL)' }),
        ),
        urls: t.Optional(
          t.Array(
            t.Object({
              dataHash: t.Optional(
                t.String({ description: 'Hash of data at the URL, used for verification' }),
              ),
              mimeType: t.Optional(t.String({ description: 'mimeType of URL content' })),
              name: t.Optional(t.String({ description: 'Name of the URL' })),
              url: t.Optional(t.String({ description: 'Actual URL' })),
            }),
          ),
        ),
        userData: t.Optional(
          t.Object(
            {
              meta: t.Optional(
                t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
              ),
            },
            { description: 'Metadata set by user on token' },
          ),
        ),
      },
      { description: 'Object representing all metadata at token issuance' },
    ),
  ),
  sendutxo: t.Optional(
    t.Array(t.String(), { description: 'Array of UTXOs to send the token from' }),
  ),
  to: t.Array(
    t.Object({
      address: t.Optional(t.String({ description: 'Address to transfer tokens to' })),
      amount: t.Optional(t.Number({ description: 'Number of tokens to send' })),
      tokenId: t.Optional(t.String({ description: 'ID of token we are sending' })),
    }),
  ),
})

export const SendTokenResponseSchema = t.Object({
  multisigOutputs: t.Optional(
    t.Array(t.Number(), { description: 'Array of indexes of multisig outputs' }),
  ),
  ntp1OutputIndexes: t.Optional(
    t.Array(t.Number(), { description: 'Array of indexes transfering NTP1 tokens' }),
  ),
  txHex: t.Optional(
    t.String({ description: 'Unsigned, raw transaction hex of the transaction to send the token' }),
  ),
})

export const SendTxRequestSchema = t.Object({
  rawtx: t.String({ description: 'Signed raw tx hex to broadcast' }),
})
