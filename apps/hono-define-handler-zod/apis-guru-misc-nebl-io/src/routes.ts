import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({
  code: z.int32().exactOptional(),
  fields: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const BroadcastTxRequestSchema = z.object({
  txHex: z.string().meta({ description: 'Signed raw tx hex to broadcast' }),
})

export type BroadcastTxRequest = z.infer<typeof BroadcastTxRequestSchema>

export const BroadcastTxResponseSchema = z.object({
  txid: z
    .string()
    .meta({ description: 'Txid of successfully broadcasted transaction' })
    .exactOptional(),
})

export type BroadcastTxResponse = z.infer<typeof BroadcastTxResponseSchema>

export const BurnTokenRequestSchema = z.object({
  burn: z
    .array(
      z.object({
        amount: z.number().meta({ description: 'Amount of tokens to burn' }).exactOptional(),
        tokenId: z.string().meta({ description: 'Unique token id we are burning' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of objects representing tokens to be burned' }),
  fee: z
    .number()
    .meta({
      description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
    }),
  from: z
    .array(z.string())
    .meta({ description: 'Array of addresses to send the token from' })
    .exactOptional(),
  transfer: z
    .array(
      z.object({
        address: z.string().meta({ description: 'Address to transfer tokens to' }).exactOptional(),
        amount: z.number().meta({ description: 'Number of tokens to send' }).exactOptional(),
        tokenId: z.string().meta({ description: 'ID of token we are sending' }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type BurnTokenRequest = z.infer<typeof BurnTokenRequestSchema>

export const BurnTokenResponseSchema = z.object({
  multisigOutputs: z
    .array(z.number())
    .meta({ description: 'Array of indexes of multisig outputs' })
    .exactOptional(),
  ntp1OutputIndexes: z
    .array(z.number())
    .meta({ description: 'Array of indexes transfering NTP1 tokens' })
    .exactOptional(),
  txHex: z
    .string()
    .meta({ description: 'Unsigned, raw transaction hex of the transaction to burn the token' })
    .exactOptional(),
})

export type BurnTokenResponse = z.infer<typeof BurnTokenResponseSchema>

export const GetAddressBalanceResponseSchema = z
  .number()
  .meta({ description: 'Address balance in satoshis' })

export type GetAddressBalanceResponse = z.infer<typeof GetAddressBalanceResponseSchema>

export const GetAddressInfoResponseSchema = z.object({
  address: z.string().meta({ description: 'The Neblio Address' }).exactOptional(),
  utxos: z
    .array(
      z.object({
        blockheight: z.number().meta({ description: 'Blockheight of the UTXO' }).exactOptional(),
        blocktime: z.number().meta({ description: 'Blocktime of the UTXO' }).exactOptional(),
        index: z
          .number()
          .meta({ description: 'Index of the UTXO at this address' })
          .exactOptional(),
        scriptPubKey: z
          .object({})
          .meta({ description: 'Object representing the scruptPubKey of the UTXO' })
          .exactOptional(),
        tokens: z
          .array(
            z.object({
              aggregationPolicy: z
                .string()
                .meta({ description: 'Whether the tokens can be aggregated together' })
                .exactOptional(),
              amount: z.number().meta({ description: 'Number of Tokens' }).exactOptional(),
              divisibility: z
                .number()
                .meta({ description: 'Decimal places the token is divisible to' })
                .exactOptional(),
              issueTxid: z
                .string()
                .meta({ description: 'TXID the token originally was issued in' })
                .exactOptional(),
              lockStatus: z
                .boolean()
                .meta({
                  description: 'Whether the token is locked, preventing more from being issued',
                })
                .exactOptional(),
              tokenId: z
                .string()
                .meta({ description: 'Unique NTP1 identifier for this token' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of NTP1 tokens in this UTXO.' })
          .exactOptional(),
        txid: z.string().meta({ description: 'Txid of this UTXO' }).exactOptional(),
        used: z.boolean().meta({ description: 'Whether the UTXO has been used' }).exactOptional(),
        value: z
          .number()
          .meta({ description: 'Value of the UTXO in NEBL satoshi' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of UTXOs held at this address.' })
    .exactOptional(),
})

export type GetAddressInfoResponse = z.infer<typeof GetAddressInfoResponseSchema>

export const GetAddressResponseSchema = z.object({
  addrStr: z.string().meta({ description: 'Address in string form' }).exactOptional(),
  balance: z.number().meta({ description: 'NEBL balance' }).exactOptional(),
  balanceSat: z.number().meta({ description: 'NEBL balance in satoshis' }).exactOptional(),
  totalReceived: z.number().meta({ description: 'Total NEBL received' }).exactOptional(),
  totalReceivedSat: z
    .number()
    .meta({ description: 'Total NEBL received in satoshis' })
    .exactOptional(),
  totalSent: z.number().meta({ description: 'Total NEBL sent' }).exactOptional(),
  totalSentSat: z.number().meta({ description: 'Total NEBL sent satoshis' }).exactOptional(),
  transactions: z
    .array(z.string())
    .meta({ description: 'Array of transaction ids for this address' })
    .exactOptional(),
  txAppearances: z
    .number()
    .meta({ description: 'Number of transactions for this address' })
    .exactOptional(),
  unconfirmedBalance: z.number().meta({ description: 'Unconfirmed NEBL balance' }).exactOptional(),
  unconfirmedBalanceSat: z
    .number()
    .meta({ description: 'Unconfirmed NEBL balance in satoshis' })
    .exactOptional(),
  unconfirmedTxAppearances: z
    .number()
    .meta({ description: 'Number of unconfirmed transactions for this address' })
    .exactOptional(),
})

export type GetAddressResponse = z.infer<typeof GetAddressResponseSchema>

export const GetAddressTotalReceivedResponseSchema = z
  .number()
  .meta({ description: 'Address total received in satoshis' })

export type GetAddressTotalReceivedResponse = z.infer<typeof GetAddressTotalReceivedResponseSchema>

export const GetAddressTotalSentResponseSchema = z
  .number()
  .meta({ description: 'Address total sent in satoshis' })

export type GetAddressTotalSentResponse = z.infer<typeof GetAddressTotalSentResponseSchema>

export const GetAddressUnconfirmedBalanceResponseSchema = z
  .number()
  .meta({ description: 'Address unconfirmed balance in satoshis' })

export type GetAddressUnconfirmedBalanceResponse = z.infer<
  typeof GetAddressUnconfirmedBalanceResponseSchema
>

export const GetAddressUtxosResponseSchema = z
  .array(
    z.object({
      address: z.string().meta({ description: 'Address' }).exactOptional(),
      amount: z.number().meta({ description: 'NEBL amount' }).exactOptional(),
      confirmations: z.number().meta({ description: 'Number of confirmations' }).exactOptional(),
      scriptPubKey: z.string().meta({ description: 'scriptPubKey' }).exactOptional(),
      ts: z.number().meta({ description: 'Timestamp' }).exactOptional(),
      txid: z.string().meta({ description: 'Transaction ID' }).exactOptional(),
      vout: z.number().meta({ description: 'vout' }).exactOptional(),
    }),
  )
  .meta({ description: "Array of objects representing this address' UTXOs" })

export type GetAddressUtxosResponse = z.infer<typeof GetAddressUtxosResponseSchema>

export const GetBlockIndexResponseSchema = z.object({
  blockHash: z.string().meta({ description: 'Hash of the requested block' }).exactOptional(),
})

export type GetBlockIndexResponse = z.infer<typeof GetBlockIndexResponseSchema>

export const GetBlockResponseSchema = z.object({
  bits: z.string().meta({ description: 'Block bits' }).exactOptional(),
  confirmations: z
    .number()
    .meta({ description: 'Number of confirmations block has' })
    .exactOptional(),
  difficulty: z.number().meta({ description: 'Block difficulty' }).exactOptional(),
  hash: z.string().meta({ description: 'Block hash' }).exactOptional(),
  height: z.number().meta({ description: 'Block height' }).exactOptional(),
  merkleroot: z.string().meta({ description: 'Merkleroot of block' }).exactOptional(),
  nextblockhash: z
    .string()
    .meta({ description: 'Hash of the next block on the chain' })
    .exactOptional(),
  nonce: z.number().meta({ description: 'Block nonce' }).exactOptional(),
  previousblockhash: z
    .string()
    .meta({ description: 'Hash of the previous block on the chain' })
    .exactOptional(),
  reward: z.number().meta({ description: 'Number of NEBL awarded in this block' }).exactOptional(),
  size: z.number().meta({ description: 'Block size in bytes' }).exactOptional(),
  time: z.number().meta({ description: 'Block time relative to epoch' }).exactOptional(),
  tx: z.array(z.string()).meta({ description: 'Array of tx ids in the block' }).exactOptional(),
  version: z.number().meta({ description: 'Block version' }).exactOptional(),
})

export type GetBlockResponse = z.infer<typeof GetBlockResponseSchema>

export const GetFaucetResponseSchema = z.object({
  data: z
    .object({
      txId: z.string().meta({ description: 'TXID of a successful withdrawal' }).exactOptional(),
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Whether the withdrawal was successful' }).exactOptional(),
})

export type GetFaucetResponse = z.infer<typeof GetFaucetResponseSchema>

export const GetRawTxResponseSchema = z.object({
  rawtx: z.string().meta({ description: 'Raw hex representing the transaction' }).exactOptional(),
})

export type GetRawTxResponse = z.infer<typeof GetRawTxResponseSchema>

export const GetStatusResponseSchema = z
  .object({})
  .meta({
    description:
      'Depending on the function called, the structure and information contained in this object will vary',
  })

export type GetStatusResponse = z.infer<typeof GetStatusResponseSchema>

export const GetSyncResponseSchema = z
  .object({
    blockChainHeight: z.number().meta({ description: 'Current blockchain height' }).exactOptional(),
    error: z.string().meta({ description: 'Recent sync error messages' }).exactOptional(),
    height: z.number().meta({ description: 'Height node is synced to' }).exactOptional(),
    status: z.string().meta({ description: 'Current sync status' }).exactOptional(),
    syncPercentage: z.number().meta({ description: 'Current sync percentage' }).exactOptional(),
    type: z.string().meta({ description: 'Node type' }).exactOptional(),
  })
  .meta({ description: 'Object containing node sync status' })

export type GetSyncResponse = z.infer<typeof GetSyncResponseSchema>

export const GetTokenHoldersResponseSchema = z.object({
  aggregationPolicy: z
    .string()
    .meta({ description: 'Whether the tokesn are aggregatable' })
    .exactOptional(),
  divibility: z
    .number()
    .meta({ description: 'How many decimal points the token is divisble to' })
    .exactOptional(),
  holders: z
    .array(z.object({ address: z.string().exactOptional(), amount: z.number().exactOptional() }))
    .exactOptional(),
  lockStatus: z
    .boolean()
    .meta({ description: 'Whether new issuances of this token are locked' })
    .exactOptional(),
  someUtxo: z.string().meta({ description: 'A UTXO of this token' }).exactOptional(),
  tokenId: z.string().meta({ description: 'TokenId of the token' }).exactOptional(),
})

export type GetTokenHoldersResponse = z.infer<typeof GetTokenHoldersResponseSchema>

export const GetTokenIdResponseSchema = z.object({
  tokenId: z.string().meta({ description: 'Unique ID of the token' }).exactOptional(),
  tokenName: z
    .string()
    .meta({ description: 'String representing the token Symbol' })
    .exactOptional(),
})

export type GetTokenIdResponse = z.infer<typeof GetTokenIdResponseSchema>

export const GetTokenMetadataResponseSchema = z.object({
  aggregationPolicy: z
    .string()
    .meta({ description: 'Whether the tokens are aggregatable' })
    .exactOptional(),
  divisibility: z
    .number()
    .meta({ description: 'Decimal places the token is divisible to' })
    .exactOptional(),
  firstBlock: z.number().meta({ description: 'Block number token was issued in' }).exactOptional(),
  initialIssuanceAmount: z
    .number()
    .meta({ description: 'Total tokens issued in initial issuance' })
    .exactOptional(),
  issuanceTxid: z.string().meta({ description: 'TXID the token was issued with' }).exactOptional(),
  issueAddress: z.string().meta({ description: 'Address that issued the tokens' }).exactOptional(),
  lockStatus: z
    .boolean()
    .meta({ description: 'Whether issuance of more tokens is locked' })
    .exactOptional(),
  metadataOfIssuance: z
    .object({
      data: z
        .object({
          description: z.string().meta({ description: 'Token description' }).exactOptional(),
          issuer: z.string().meta({ description: 'Name of token issuer' }).exactOptional(),
          tokenName: z.string().meta({ description: 'Token symbol' }).exactOptional(),
          userData: z
            .object({
              meta: z
                .array(
                  z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Metadata set by user on token' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'Metadata set at issuance' })
    .exactOptional(),
  metadataOfUtxo: z
    .object({
      userData: z
        .object({ meta: z.array(z.object({})).exactOptional() })
        .meta({ description: 'Metadata set by user on token for UTXO' })
        .exactOptional(),
    })
    .meta({ description: 'Metadata set for UTXO' })
    .exactOptional(),
  numOfBurns: z
    .number()
    .meta({ description: 'Number of times tokens have been burned' })
    .exactOptional(),
  numOfHolders: z
    .number()
    .meta({ description: 'Total number of addresses this token is held at' })
    .exactOptional(),
  numOfIssuance: z
    .number()
    .meta({ description: 'Total number of times this token has been issued' })
    .exactOptional(),
  numOfTransfers: z
    .number()
    .meta({ description: 'Total number of transactions of this token' })
    .exactOptional(),
  someUtxo: z.string().meta({ description: 'Example UTXO containing this token.' }).exactOptional(),
  tokenId: z.string().meta({ description: 'ID of the token' }).exactOptional(),
  totalSupply: z.number().meta({ description: 'Total number of tokens in supply' }).exactOptional(),
})

export type GetTokenMetadataResponse = z.infer<typeof GetTokenMetadataResponseSchema>

export const GetTransactionInfoResponseSchema = z.object({
  blockhash: z
    .string()
    .meta({ description: 'Hash of the block this transaction is in' })
    .exactOptional(),
  blockheight: z.number().meta({ description: 'Block height of this transaction' }).exactOptional(),
  blocktime: z.number().meta({ description: 'Block time of this transaction' }).exactOptional(),
  confirmations: z
    .number()
    .meta({ description: 'Number of transaction confirmations' })
    .exactOptional(),
  fee: z
    .number()
    .meta({ description: 'Total NEBL used as fee for this transcation in satoshis' })
    .exactOptional(),
  hex: z.string().meta({ description: 'Transaction in raw hex' }).exactOptional(),
  locktime: z.number().meta({ description: 'Transaction locktime' }).exactOptional(),
  time: z.number().meta({ description: 'Transaction time' }).exactOptional(),
  totalsent: z
    .number()
    .meta({ description: 'Total NEBL sent in this transaction in satoshis' })
    .exactOptional(),
  txid: z.string().meta({ description: 'TXID of transaction' }).exactOptional(),
  version: z.number().meta({ description: 'Transaction version' }).exactOptional(),
  vin: z
    .array(
      z.object({
        previousOutput: z
          .object({
            addresses: z.array(z.string()).exactOptional(),
            asm: z.string().exactOptional(),
            hex: z.string().exactOptional(),
            reqSigs: z.number().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        scriptSig: z
          .object({ asm: z.string().exactOptional(), hex: z.string().exactOptional() })
          .exactOptional(),
        sequence: z.number().exactOptional(),
        tokens: z
          .array(
            z.object({
              aggregationPolicy: z
                .string()
                .meta({ description: 'Whether the tokens are aggregatable' })
                .exactOptional(),
              amount: z.number().meta({ description: 'Number of tokens' }).exactOptional(),
              divisibility: z
                .number()
                .meta({ description: 'Decimal places the token is divisible to' })
                .exactOptional(),
              issueTxid: z
                .string()
                .meta({ description: 'TXID the token was issued in' })
                .exactOptional(),
              lockStatus: z
                .boolean()
                .meta({ description: 'Whether issuance of more tokens is locked' })
                .exactOptional(),
              tokenId: z.string().meta({ description: 'ID of the token' }).exactOptional(),
            }),
          )
          .exactOptional(),
        txid: z.string().meta({ description: 'TXID of the input' }).exactOptional(),
        value: z.number().meta({ description: 'Value of input in NEBL satoshi' }).exactOptional(),
        vout: z.number().meta({ description: 'output index' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of transaction inputs' })
    .exactOptional(),
  vout: z
    .array(
      z.object({
        blockheight: z
          .number()
          .meta({ description: 'Blockheight of this transaction' })
          .exactOptional(),
        n: z.number().meta({ description: 'Output index' }).exactOptional(),
        scriptPubKey: z
          .object({
            addresses: z.array(z.string()).exactOptional(),
            asm: z.string().exactOptional(),
            hex: z.string().exactOptional(),
            reqSigs: z.number().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        tokens: z
          .array(
            z.object({
              aggregationPolicy: z
                .string()
                .meta({ description: 'Whether the tokens are aggregatable' })
                .exactOptional(),
              amount: z.number().meta({ description: 'Number of tokens' }).exactOptional(),
              divisibility: z
                .number()
                .meta({ description: 'Decimal places the token is divisible to' })
                .exactOptional(),
              issueTxid: z
                .string()
                .meta({ description: 'TXID the token was issued in' })
                .exactOptional(),
              lockStatus: z
                .boolean()
                .meta({ description: 'Whether issuance of more tokens is locked' })
                .exactOptional(),
              tokenId: z.string().meta({ description: 'ID of the token' }).exactOptional(),
            }),
          )
          .exactOptional(),
        used: z
          .boolean()
          .meta({ description: 'Whether this output has now been used' })
          .exactOptional(),
        usedBlockheight: z
          .number()
          .meta({ description: 'Blockheight this output was used in' })
          .exactOptional(),
        usedTxid: z.string().meta({ description: 'TXID this output was used in' }).exactOptional(),
        value: z
          .number()
          .meta({ description: 'Value of the output in NEBL satoshi' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of transaction outputs' })
    .exactOptional(),
})

export type GetTransactionInfoResponse = z.infer<typeof GetTransactionInfoResponseSchema>

export const GetTxResponseSchema = z.object({
  blockhash: z
    .string()
    .meta({ description: 'Hash of the block this transaction is in' })
    .exactOptional(),
  blockheight: z.number().meta({ description: 'Block height of this transaction' }).exactOptional(),
  blocktime: z.number().meta({ description: 'Block time of this transaction' }).exactOptional(),
  confirmations: z
    .number()
    .meta({ description: 'Number of transaction confirmations' })
    .exactOptional(),
  fee: z
    .number()
    .meta({ description: 'Total NEBL used as fee for this transcation in satoshis' })
    .exactOptional(),
  fees: z
    .number()
    .meta({ description: 'Total NEBL used in fees for this transaction' })
    .exactOptional(),
  locktime: z.number().meta({ description: 'Transaction locktime' }).exactOptional(),
  size: z.number().meta({ description: 'Transcation size in bytes' }).exactOptional(),
  time: z.number().meta({ description: 'Transaction time' }).exactOptional(),
  totalsent: z
    .number()
    .meta({ description: 'Total NEBL sent in this transaction in satoshis' })
    .exactOptional(),
  txid: z.string().meta({ description: 'TXID of transaction' }).exactOptional(),
  valueIn: z.number().meta({ description: 'Total NEBL input in this transaction' }).exactOptional(),
  valueOut: z
    .number()
    .meta({ description: 'Total NEBL output in this transaction' })
    .exactOptional(),
  version: z.number().meta({ description: 'Transaction version' }).exactOptional(),
  vin: z
    .array(
      z.object({
        n: z.number().meta({ description: 'input index' }).exactOptional(),
        scriptSig: z
          .object({ asm: z.string().exactOptional(), hex: z.string().exactOptional() })
          .exactOptional(),
        sequence: z.number().exactOptional(),
        txid: z.string().meta({ description: 'TXID of the input' }).exactOptional(),
        value: z.number().meta({ description: 'Value of input in NEBL' }).exactOptional(),
        valueSat: z
          .number()
          .meta({ description: 'Value of input in NEBL satoshi' })
          .exactOptional(),
        vout: z.number().meta({ description: 'output index' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of transaction inputs' })
    .exactOptional(),
  vout: z
    .array(
      z.object({
        blockheight: z
          .number()
          .meta({ description: 'Blockheight of this transaction' })
          .exactOptional(),
        n: z.number().meta({ description: 'Output index' }).exactOptional(),
        scriptPubKey: z
          .object({
            addresses: z.array(z.string()).exactOptional(),
            asm: z.string().exactOptional(),
            hex: z.string().exactOptional(),
            reqSigs: z.number().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        used: z
          .boolean()
          .meta({ description: 'Whether this output has now been used' })
          .exactOptional(),
        usedBlockheight: z
          .number()
          .meta({ description: 'Blockheight this output was used in' })
          .exactOptional(),
        usedTxid: z.string().meta({ description: 'TXID this output was used in' }).exactOptional(),
        value: z.number().meta({ description: 'Value of the output in NEBL' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of transaction outputs' })
    .exactOptional(),
})

export type GetTxResponse = z.infer<typeof GetTxResponseSchema>

export const GetTxsResponseSchema = z
  .object({
    pagesTotal: z.number().meta({ description: 'Number of pages of transactions' }).exactOptional(),
    txs: z
      .array(GetTxResponseSchema)
      .meta({ description: 'Array of transaction objects' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing an array of transaction objects' })

export type GetTxsResponse = z.infer<typeof GetTxsResponseSchema>

export const IssueTokenRequestSchema = z.object({
  amount: z.number().meta({ description: 'Number of tokens to issue' }),
  divisibility: z
    .number()
    .meta({ description: 'Number of decimal places the token should be divisble by (0-7)' }),
  fee: z
    .number()
    .meta({
      description: 'Fee in satoshi to include in the issuance transaction min 1000000000 (10 NEBL)',
    }),
  flags: z
    .object({
      splitChange: z
        .boolean()
        .meta({
          description:
            'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
        })
        .exactOptional(),
    })
    .meta({ description: 'Object representing flags that potentialy modify this transaction' })
    .exactOptional(),
  issueAddress: z.string().meta({ description: 'Address issuing the token' }),
  metadata: z
    .object({
      description: z
        .string()
        .meta({ description: 'Long name or description of token (ex. Nibble)' })
        .exactOptional(),
      encryptions: z
        .array(
          z.object({
            format: z.string().meta({ description: 'key format (pem or der)' }).exactOptional(),
            key: z.string().meta({ description: 'userData key to encrypt' }).exactOptional(),
            pubkey: z
              .string()
              .meta({ description: 'RSA public key used for encryption' })
              .exactOptional(),
            type: z.string().meta({ description: 'pkcs1 or pkcs8' }).exactOptional(),
          }),
        )
        .meta({ description: 'Array of encryption instruction objects for encrypting userData' })
        .exactOptional(),
      issuer: z.string().meta({ description: 'Name of token issuer' }).exactOptional(),
      rules: z
        .object({
          expiration: z
            .object({
              locked: z
                .boolean()
                .meta({ description: 'Whether this rule can be modified in future transactions' })
                .exactOptional(),
              validUntil: z.number().meta({ description: 'Blockheight at wh' }).exactOptional(),
            })
            .meta({ description: 'Object describing expiration rules of the token' })
            .exactOptional(),
          fees: z
            .object({
              items: z
                .array(
                  z.object({
                    address: z
                      .string()
                      .meta({ description: 'Address fee is auto sent to' })
                      .exactOptional(),
                    tokenId: z
                      .string()
                      .meta({
                        description:
                          'How fee should be paid, either with a tokenId, or with NEBL if null',
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Array of objects describing fee rules' })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({ description: 'Whether this rule can be modified in future transactions' })
                .exactOptional(),
            })
            .exactOptional(),
          holders: z
            .array(
              z.object({
                address: z
                  .string()
                  .meta({ description: 'Address that can hold the token' })
                  .exactOptional(),
                locked: z
                  .boolean()
                  .meta({ description: 'Whether this rule can be modified in future transactions' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of objects describing what addresses can hold the token' })
            .exactOptional(),
        })
        .meta({ description: 'Object describing token rules' })
        .exactOptional(),
      tokenName: z
        .string()
        .meta({ description: 'Token Symbol it will be identified by (ex. NIBBL)' })
        .exactOptional(),
      urls: z
        .array(
          z.object({
            dataHash: z
              .string()
              .meta({ description: 'Hash of data at the URL, used for verification' })
              .exactOptional(),
            mimeType: z.string().meta({ description: 'mimeType of URL content' }).exactOptional(),
            name: z.string().meta({ description: 'Name of the URL' }).exactOptional(),
            url: z.string().meta({ description: 'Actual URL' }).exactOptional(),
          }),
        )
        .exactOptional(),
      userData: z
        .object({
          meta: z
            .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
            .exactOptional(),
        })
        .meta({ description: 'Metadata set by user on token' })
        .exactOptional(),
    })
    .meta({ description: 'Object representing all metadata at token issuance' })
    .exactOptional(),
  reissuable: z.boolean().meta({ description: 'whether the token should be reissuable' }),
  transfer: z.array(
    z.object({
      address: z
        .string()
        .meta({ description: 'Address to send the amount of issued tokens to' })
        .exactOptional(),
      amount: z.number().exactOptional(),
    }),
  ),
})

export type IssueTokenRequest = z.infer<typeof IssueTokenRequestSchema>

export const IssueTokenResponseSchema = z.object({
  tokenId: z.string().meta({ description: 'TokenId of the to be issued token' }).exactOptional(),
  txHex: z
    .string()
    .meta({ description: 'Unsigned, raw transaction hex of the transaction to issue the token' })
    .exactOptional(),
})

export type IssueTokenResponse = z.infer<typeof IssueTokenResponseSchema>

export const RpcRequestSchema = z.object({
  id: z
    .string()
    .default('neblio-apis')
    .meta({ description: 'Identifier of RCP caller', examples: ['neblio-apis'] }),
  jsonrpc: z
    .string()
    .default('1.0')
    .meta({ description: 'JSON-RPC version', examples: ['1.0'] }),
  method: z
    .string()
    .meta({ description: 'Name of the Neblio RPC method to call', examples: ['getstakinginfo'] }),
  params: z
    .array(z.string())
    .meta({
      description: 'Array of string params that should be passed to the RPC method.',
      examples: [[]],
    }),
})

export type RpcRequest = z.infer<typeof RpcRequestSchema>

export const RpcResponseSchema = z
  .object({
    error: z
      .object({})
      .meta({ description: 'Object containing any error information.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Identifier of RCP caller' }).exactOptional(),
    result: z
      .object({})
      .meta({ description: 'Object containing the response output.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing the JSON response from the Neblio node.' })

export type RpcResponse = z.infer<typeof RpcResponseSchema>

export const SendTokenRequestSchema = z.object({
  fee: z
    .number()
    .meta({
      description: 'Fee in satoshi to include in the issuance transaction min 10000 (0.0001 NEBL)',
    }),
  flags: z
    .object({
      splitChange: z
        .boolean()
        .meta({
          description:
            'If true change will be split into 2 outputs, one for NEBL change and one for NTP1 change (recommended)',
        })
        .exactOptional(),
    })
    .meta({ description: 'Object representing flags that potentialy modify this transaction' })
    .exactOptional(),
  from: z
    .array(z.string())
    .meta({ description: 'Array of addresses to send the token from' })
    .exactOptional(),
  metadata: z
    .object({
      description: z
        .string()
        .meta({ description: 'Long name or description of token (ex. Nibble)' })
        .exactOptional(),
      encryptions: z
        .array(
          z.object({
            format: z.string().meta({ description: 'key format (pem or der)' }).exactOptional(),
            key: z.string().meta({ description: 'userData key to encrypt' }).exactOptional(),
            pubkey: z
              .string()
              .meta({ description: 'RSA public key used for encryption' })
              .exactOptional(),
            type: z.string().meta({ description: 'pkcs1 or pkcs8' }).exactOptional(),
          }),
        )
        .meta({ description: 'Array of encryption instruction objects for encrypting userData' })
        .exactOptional(),
      issuer: z.string().meta({ description: 'Name of token issuer' }).exactOptional(),
      rules: z
        .object({
          expiration: z
            .object({
              locked: z
                .boolean()
                .meta({ description: 'Whether this rule can be modified in future transactions' })
                .exactOptional(),
              validUntil: z.number().meta({ description: 'Blockheight at wh' }).exactOptional(),
            })
            .meta({ description: 'Object describing expiration rules of the token' })
            .exactOptional(),
          fees: z
            .object({
              items: z
                .array(
                  z.object({
                    address: z
                      .string()
                      .meta({ description: 'Address fee is auto sent to' })
                      .exactOptional(),
                    tokenId: z
                      .string()
                      .meta({
                        description:
                          'How fee should be paid, either with a tokenId, or with NEBL if null',
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description: 'Amount of NTP1 token, or NEBL (in satoshi) to pay as fee',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Array of objects describing fee rules' })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({ description: 'Whether this rule can be modified in future transactions' })
                .exactOptional(),
            })
            .exactOptional(),
          holders: z
            .array(
              z.object({
                address: z
                  .string()
                  .meta({ description: 'Address that can hold the token' })
                  .exactOptional(),
                locked: z
                  .boolean()
                  .meta({ description: 'Whether this rule can be modified in future transactions' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of objects describing what addresses can hold the token' })
            .exactOptional(),
        })
        .meta({ description: 'Object describing token rules' })
        .exactOptional(),
      tokenName: z
        .string()
        .meta({ description: 'Token Symbol it will be identified by (ex. NIBBL)' })
        .exactOptional(),
      urls: z
        .array(
          z.object({
            dataHash: z
              .string()
              .meta({ description: 'Hash of data at the URL, used for verification' })
              .exactOptional(),
            mimeType: z.string().meta({ description: 'mimeType of URL content' }).exactOptional(),
            name: z.string().meta({ description: 'Name of the URL' }).exactOptional(),
            url: z.string().meta({ description: 'Actual URL' }).exactOptional(),
          }),
        )
        .exactOptional(),
      userData: z
        .object({
          meta: z
            .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
            .exactOptional(),
        })
        .meta({ description: 'Metadata set by user on token' })
        .exactOptional(),
    })
    .meta({ description: 'Object representing all metadata at token issuance' })
    .exactOptional(),
  sendutxo: z
    .array(z.string())
    .meta({ description: 'Array of UTXOs to send the token from' })
    .exactOptional(),
  to: z.array(
    z.object({
      address: z.string().meta({ description: 'Address to transfer tokens to' }).exactOptional(),
      amount: z.number().meta({ description: 'Number of tokens to send' }).exactOptional(),
      tokenId: z.string().meta({ description: 'ID of token we are sending' }).exactOptional(),
    }),
  ),
})

export type SendTokenRequest = z.infer<typeof SendTokenRequestSchema>

export const SendTokenResponseSchema = z.object({
  multisigOutputs: z
    .array(z.number())
    .meta({ description: 'Array of indexes of multisig outputs' })
    .exactOptional(),
  ntp1OutputIndexes: z
    .array(z.number())
    .meta({ description: 'Array of indexes transfering NTP1 tokens' })
    .exactOptional(),
  txHex: z
    .string()
    .meta({ description: 'Unsigned, raw transaction hex of the transaction to send the token' })
    .exactOptional(),
})

export type SendTokenResponse = z.infer<typeof SendTokenResponseSchema>

export const SendTxRequestSchema = z.object({
  rawtx: z.string().meta({ description: 'Signed raw tx hex to broadcast' }),
})

export type SendTxRequest = z.infer<typeof SendTxRequestSchema>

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
  param: z.object({ address: z.string() }),
  response: GetAddressResponseSchema,
})

export const getInsAddrAddressBalanceHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressBalanceResponseSchema,
})

export const getInsAddrAddressTotalReceivedHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressTotalReceivedResponseSchema,
})

export const getInsAddrAddressTotalSentHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressTotalSentResponseSchema,
})

export const getInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressUnconfirmedBalanceResponseSchema,
})

export const getInsAddrAddressUtxoHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressUtxosResponseSchema,
})

export const getInsBlockIndexBlockindexHandler = defineHandler({
  param: z.object({
    blockindex: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: GetBlockIndexResponseSchema,
})

export const getInsBlockBlockhashHandler = defineHandler({
  param: z.object({ blockhash: z.string() }),
  response: GetBlockResponseSchema,
})

export const getInsRawtxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetRawTxResponseSchema,
})

export const getInsStatusHandler = defineHandler({
  query: z.object({ q: z.string().exactOptional() }),
  response: GetStatusResponseSchema,
})

export const getInsSyncHandler = defineHandler({ response: GetSyncResponseSchema })

export const postInsTxSendHandler = defineHandler({
  json: SendTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const getInsTxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetTxResponseSchema,
})

export const getInsTxsHandler = defineHandler({
  query: z.object({
    address: z.string().exactOptional(),
    block: z.string().exactOptional(),
    pageNum: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTxsResponseSchema,
})

export const getNtp1AddressinfoAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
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
  param: z.object({ tokenid: z.string() }),
  response: GetTokenHoldersResponseSchema,
})

export const getNtp1TokenidTokensymbolHandler = defineHandler({
  param: z.object({ tokensymbol: z.string() }),
  response: GetTokenIdResponseSchema,
})

export const getNtp1TokenmetadataTokenidHandler = defineHandler({
  param: z.object({ tokenid: z.string() }),
  query: z.object({
    verbosity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTokenMetadataResponseSchema,
})

export const getNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: z.object({ tokenid: z.string(), utxo: z.string() }),
  query: z.object({
    verbosity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTokenMetadataResponseSchema,
})

export const getNtp1TransactioninfoTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetTransactionInfoResponseSchema,
})

export const getTestnetFaucetHandler = defineHandler({
  query: z.object({
    address: z.string(),
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetFaucetResponseSchema,
})

export const getTestnetInsAddrAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressResponseSchema,
})

export const getTestnetInsAddrAddressBalanceHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressBalanceResponseSchema,
})

export const getTestnetInsAddrAddressTotalReceivedHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressTotalReceivedResponseSchema,
})

export const getTestnetInsAddrAddressTotalSentHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressTotalSentResponseSchema,
})

export const getTestnetInsAddrAddressUnconfirmedBalanceHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressUnconfirmedBalanceResponseSchema,
})

export const getTestnetInsAddrAddressUtxoHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAddressUtxosResponseSchema,
})

export const getTestnetInsBlockIndexBlockindexHandler = defineHandler({
  param: z.object({
    blockindex: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: GetBlockIndexResponseSchema,
})

export const getTestnetInsBlockBlockhashHandler = defineHandler({
  param: z.object({ blockhash: z.string() }),
  response: GetBlockResponseSchema,
})

export const getTestnetInsRawtxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetRawTxResponseSchema,
})

export const getTestnetInsStatusHandler = defineHandler({
  query: z.object({ q: z.string().exactOptional() }),
  response: GetStatusResponseSchema,
})

export const getTestnetInsSyncHandler = defineHandler({ response: GetSyncResponseSchema })

export const postTestnetInsTxSendHandler = defineHandler({
  json: SendTxRequestSchema,
  response: BroadcastTxResponseSchema,
})

export const getTestnetInsTxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetTxResponseSchema,
})

export const getTestnetInsTxsHandler = defineHandler({
  query: z.object({
    address: z.string().exactOptional(),
    block: z.string().exactOptional(),
    pageNum: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTxsResponseSchema,
})

export const getTestnetNtp1AddressinfoAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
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
  param: z.object({ tokenid: z.string() }),
  response: GetTokenHoldersResponseSchema,
})

export const getTestnetNtp1TokenidTokensymbolHandler = defineHandler({
  param: z.object({ tokensymbol: z.string() }),
  response: GetTokenIdResponseSchema,
})

export const getTestnetNtp1TokenmetadataTokenidHandler = defineHandler({
  param: z.object({ tokenid: z.string() }),
  query: z.object({
    verbosity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTokenMetadataResponseSchema,
})

export const getTestnetNtp1TokenmetadataTokenidUtxoHandler = defineHandler({
  param: z.object({ tokenid: z.string(), utxo: z.string() }),
  query: z.object({
    verbosity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: GetTokenMetadataResponseSchema,
})

export const getTestnetNtp1TransactioninfoTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: GetTransactionInfoResponseSchema,
})
