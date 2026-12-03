import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  { ethereumaddress: Type.String() },
  { ref: 'Address', examples: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }] },
)

export type Address = Static<typeof AddressSchema>

export const CipherparamsSchema = Type.Object(
  { iv: Type.String() },
  { ref: 'Cipherparams', examples: [{ iv: '76e6f2497b9f2a8e024fc752a5418a6d' }] },
)

export type Cipherparams = Static<typeof CipherparamsSchema>

export const KdfparamsSchema = Type.Object(
  {
    dklen: Type.Integer(),
    n: Type.Integer(),
    p: Type.Integer(),
    r: Type.Integer(),
    salt: Type.String(),
  },
  {
    ref: 'Kdfparams',
    examples: [
      {
        dklen: 32,
        n: 131072,
        p: 1,
        r: 8,
        salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
      },
    ],
  },
)

export type Kdfparams = Static<typeof KdfparamsSchema>

export const CryptoSchema = Type.Object(
  {
    cipher: Type.String(),
    cipherparams: CipherparamsSchema,
    ciphertext: Type.String(),
    kdf: Type.String(),
    kdfparams: KdfparamsSchema,
    mac: Type.String(),
  },
  {
    ref: 'Crypto',
    examples: [
      {
        cipher: 'aes-128-ctr',
        cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
        ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
        kdf: 'scrypt',
        kdfparams: {
          dklen: 32,
          n: 131072,
          p: 1,
          r: 8,
          salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
        },
        mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
      },
    ],
  },
)

export type Crypto = Static<typeof CryptoSchema>

export const ContentSchema = Type.Object(
  { address: Type.String(), crypto: CryptoSchema, id: Type.String(), version: Type.Integer() },
  {
    ref: 'Content',
    examples: [
      {
        address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        crypto: {
          cipher: 'aes-128-ctr',
          cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
          ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
          kdf: 'scrypt',
          kdfparams: {
            dklen: 32,
            n: 131072,
            p: 1,
            r: 8,
            salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
          },
          mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
        },
        id: '85b790ff-408e-42b8-b123-bec9523964dc',
        version: 3,
      },
    ],
  },
)

export type Content = Static<typeof ContentSchema>

export const FailedIpnSchema = Type.Object(
  {
    action: Type.String(),
    amount: Type.String(),
    contractaddress: Type.String(),
    ethereumaddress: Type.String(),
    id: Type.String(),
    timestamp: Type.String(),
    url: Type.String(),
  },
  {
    ref: 'FailedIpn',
    examples: [
      {
        action: 'deposit',
        amount: '496588.7771277759',
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        id: '17766',
        timestamp: '2020-09-19 14:33:01',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type FailedIpn = Static<typeof FailedIpnSchema>

export const IpnSchema = Type.Object(
  { contractaddress: Type.String(), ethereumaddress: Type.String(), url: Type.String() },
  {
    ref: 'Ipn',
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type Ipn = Static<typeof IpnSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.String(),
    block_number: Type.String(),
    contract_address: Type.String(),
    from: Type.String(),
    gas: Type.String(),
    gas_price: Type.String(),
    to: Type.String(),
    token_decimals: Type.String(),
    token_name: Type.String(),
    token_supply: Type.String(),
    token_symbol: Type.String(),
    txid: Type.String(),
    type: Type.String(),
  },
  {
    ref: 'Transaction',
    examples: [
      {
        amount: '10',
        block_number: '6432816',
        contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
        from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
        gas: '90000',
        gas_price: '9',
        to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
        token_decimals: '18',
        token_name: 'Shopiblock',
        token_supply: '1000000000',
        token_symbol: 'SHB',
        txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
        type: 'ERC20',
      },
    ],
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const ClearAddressSchema = Type.Object(
  {
    amount: Type.Number(),
    ethereumaddress: Type.String(),
    gas: Type.Number(),
    newaddress: Type.String(),
    ok: Type.Boolean(),
    total: Type.String(),
    txid: Type.String(),
  },
  {
    ref: 'clearAddress',
    examples: [
      {
        amount: 0.02300916225,
        ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        gas: 0.0025199999999999997,
        newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        ok: true,
        total: '0.025529162250000000',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  },
)

export type ClearAddress = Static<typeof ClearAddressSchema>

export const ClearAddressRequestSchema = Type.Object(
  { ethereumaddress: Type.String(), newaddress: Type.String(), password: Type.String() },
  {
    ref: 'clearAddressRequest',
    examples: [
      {
        ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        password: 'padN39QkRA2hJ',
      },
    ],
  },
)

export type ClearAddressRequest = Static<typeof ClearAddressRequestSchema>

export const DeleteAddressSchema = Type.Object(
  { deleted: Type.Boolean(), ethereumaddress: Type.String(), ok: Type.Boolean() },
  {
    ref: 'deleteAddress',
    examples: [
      { deleted: true, ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', ok: true },
    ],
  },
)

export type DeleteAddress = Static<typeof DeleteAddressSchema>

export const DeleteAddressRequestSchema = Type.Object(
  { ethereumaddress: Type.String(), password: Type.String() },
  {
    ref: 'deleteAddressRequest',
    examples: [
      { ethereumaddress: '0x71892689ed0d79d88ab6ea3783b571b8ece9bee3', password: 'padN39QkRA2hJ' },
    ],
  },
)

export type DeleteAddressRequest = Static<typeof DeleteAddressRequestSchema>

export const ExportAddressSchema = Type.Object(
  { content: Type.String(), filename: Type.String(), ok: Type.Boolean() },
  {
    ref: 'exportAddress',
    examples: [
      {
        content:
          "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  },
)

export type ExportAddress = Static<typeof ExportAddressSchema>

export const ExportAddressRequestSchema = Type.Object(
  { ethaddress: Type.String(), password: Type.String() },
  {
    ref: 'exportAddressRequest',
    examples: [
      { ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', password: 'padN39QkRA2hJ' },
    ],
  },
)

export type ExportAddressRequest = Static<typeof ExportAddressRequestSchema>

export const GetBlockSchema = Type.Object(
  {
    block_number: Type.String(),
    difficulty: Type.String(),
    gas_limit: Type.String(),
    gas_used: Type.String(),
    hash: Type.String(),
    miner: Type.String(),
    ok: Type.Boolean(),
    parent_hash: Type.String(),
    size_in_bytes: Type.String(),
    time_stamp: Type.String(),
    transactions_count: Type.String(),
  },
  {
    ref: 'getBlock',
    examples: [
      {
        block_number: '5000000',
        difficulty: '2546613975853490',
        gas_limit: '8000029',
        gas_used: '7994053',
        hash: '0x7d5a4369273c723454ac137f48a4f142b097aa2779464e6505f1b1c5e37b5382',
        miner: '0xb2930B35844a230f00E51431aCAe96Fe543a0347',
        ok: true,
        parent_hash: '0xcae4df80f5862e4321690857eded0d8a40136dafb8155453920bade5bd0c46c0',
        size_in_bytes: '24017',
        time_stamp: '2018-01-30 14:41:33',
        transactions_count: '109',
      },
    ],
  },
)

export type GetBlock = Static<typeof GetBlockSchema>

export const GetBlockRequestSchema = Type.Object(
  { block: Type.String() },
  { ref: 'getBlockRequest', examples: [{ block: '5000000' }] },
)

export type GetBlockRequest = Static<typeof GetBlockRequestSchema>

export const GetEthereumBalanceSchema = Type.Object(
  { balance: Type.Number(), ethereumaddress: Type.String(), ok: Type.Boolean() },
  {
    ref: 'getEthereumBalance',
    examples: [
      {
        balance: 0.009956019840987648,
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  },
)

export type GetEthereumBalance = Static<typeof GetEthereumBalanceSchema>

export const GetEthereumBalanceRequestSchema = Type.Object(
  { ethereumaddress: Type.String() },
  {
    ref: 'getEthereumBalanceRequest',
    examples: [{ ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce' }],
  },
)

export type GetEthereumBalanceRequest = Static<typeof GetEthereumBalanceRequestSchema>

export const GetExchangeRateSchema = Type.Object(
  { currency: Type.String(), ok: Type.Boolean(), rate: Type.Number() },
  { ref: 'getExchangeRate', examples: [{ currency: 'eur', ok: true, rate: 321.2 }] },
)

export type GetExchangeRate = Static<typeof GetExchangeRateSchema>

export const GetExchangeRateRequestSchema = Type.Object(
  { currency: Type.String() },
  { ref: 'getExchangeRateRequest', examples: [{ currency: 'eur' }] },
)

export type GetExchangeRateRequest = Static<typeof GetExchangeRateRequestSchema>

export const GetGasPriceSchema = Type.Object(
  { gasprice: Type.Integer(), ok: Type.Boolean() },
  { ref: 'getGasPrice', examples: [{ gasprice: 70, ok: true }] },
)

export type GetGasPrice = Static<typeof GetGasPriceSchema>

export const GetLastBlockNumberSchema = Type.Object(
  { blocknumber: Type.Integer(), ok: Type.Boolean() },
  { ref: 'getLastBlockNumber', examples: [{ blocknumber: 10892021, ok: true }] },
)

export type GetLastBlockNumber = Static<typeof GetLastBlockNumberSchema>

export const GetTokenSchema = Type.Object(
  {
    contractaddress: Type.String(),
    decimals: Type.Integer(),
    name: Type.String(),
    ok: Type.Boolean(),
    supply: Type.Integer(),
    symbol: Type.String(),
  },
  {
    ref: 'getToken',
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        decimals: 2,
        name: 'Bitfranken',
        ok: true,
        supply: 76507131570,
        symbol: 'BIFRA',
      },
    ],
  },
)

export type GetToken = Static<typeof GetTokenSchema>

export const GetTokenBalanceSchema = Type.Object(
  {
    balance: Type.Integer(),
    contractaddress: Type.String(),
    ethereumaddress: Type.String(),
    ok: Type.Boolean(),
  },
  {
    ref: 'getTokenBalance',
    examples: [
      {
        balance: 9980,
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  },
)

export type GetTokenBalance = Static<typeof GetTokenBalanceSchema>

export const GetTokenBalanceRequestSchema = Type.Object(
  { contractaddress: Type.String(), ethereumaddress: Type.String() },
  {
    ref: 'getTokenBalanceRequest',
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      },
    ],
  },
)

export type GetTokenBalanceRequest = Static<typeof GetTokenBalanceRequestSchema>

export const GetTokenRequestSchema = Type.Object(
  { contractaddress: Type.String() },
  {
    ref: 'getTokenRequest',
    examples: [{ contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915' }],
  },
)

export type GetTokenRequest = Static<typeof GetTokenRequestSchema>

export const GetTransactionsSchema = Type.Object(
  { ok: Type.Boolean(), transactions: Type.Array(TransactionSchema) },
  {
    ref: 'getTransactions',
    examples: [
      {
        ok: true,
        transactions: [
          {
            amount: '10',
            block_number: '6432816',
            contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
            from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
            gas: '90000',
            gas_price: '9',
            to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
            token_decimals: '18',
            token_name: 'Shopiblock',
            token_supply: '1000000000',
            token_symbol: 'SHB',
            txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
            type: 'ERC20',
          },
        ],
      },
    ],
  },
)

export type GetTransactions = Static<typeof GetTransactionsSchema>

export const GetTransactionsRequestSchema = Type.Object(
  { txid: Type.String() },
  {
    ref: 'getTransactionsRequest',
    examples: [{ txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b' }],
  },
)

export type GetTransactionsRequest = Static<typeof GetTransactionsRequestSchema>

export const ImportAddressSchema = Type.Object(
  { ethaddress: Type.String(), filename: Type.String(), ok: Type.Boolean() },
  {
    ref: 'importAddress',
    examples: [
      {
        ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  },
)

export type ImportAddress = Static<typeof ImportAddressSchema>

export const ImportAddressRequestSchema = Type.Object(
  { content: ContentSchema, filename: Type.String(), password: Type.String() },
  {
    ref: 'importAddressRequest',
    examples: [
      {
        content: {
          address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
          crypto: {
            cipher: 'aes-128-ctr',
            cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
            ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
            kdf: 'scrypt',
            kdfparams: {
              dklen: 32,
              n: 131072,
              p: 1,
              r: 8,
              salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
            },
            mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
          },
          id: '85b790ff-408e-42b8-b123-bec9523964dc',
          version: 3,
        },
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        password: 'padN39QkRA2hJ',
      },
    ],
  },
)

export type ImportAddressRequest = Static<typeof ImportAddressRequestSchema>

export const ListAddressesSchema = Type.Object(
  { addresses: Type.Array(AddressSchema), ok: Type.Boolean() },
  {
    ref: 'listAddresses',
    examples: [
      { addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }], ok: true },
    ],
  },
)

export type ListAddresses = Static<typeof ListAddressesSchema>

export const ListFailedIPNsSchema = Type.Object(
  { failed_ipns: Type.Array(FailedIpnSchema), ok: Type.Boolean() },
  {
    ref: 'listFailedIPNs',
    examples: [
      {
        failed_ipns: [
          {
            action: 'deposit',
            amount: '496588.7771277759',
            contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
            ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
            id: '17766',
            timestamp: '2020-09-19 14:33:01',
            url: 'https://yoururl.com/ipnreceiver.php',
          },
        ],
        ok: true,
      },
    ],
  },
)

export type ListFailedIPNs = Static<typeof ListFailedIPNsSchema>

export const ListSubscribedAddressesSchema = Type.Object(
  { ipns: Type.Array(IpnSchema), ok: Type.Boolean() },
  {
    ref: 'listSubscribedAddresses',
    examples: [
      {
        ipns: [
          {
            contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
            ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
            url: 'https://yoururl.com/ipnreceiver.php',
          },
        ],
        ok: true,
      },
    ],
  },
)

export type ListSubscribedAddresses = Static<typeof ListSubscribedAddressesSchema>

export const NewAddressSchema = Type.Object(
  { ethereumaddress: Type.String(), ok: Type.Boolean(), password: Type.String() },
  {
    ref: 'newAddress',
    examples: [
      {
        ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
        password: 'padN39QkRA2hJ',
      },
    ],
  },
)

export type NewAddress = Static<typeof NewAddressSchema>

export const NewAddressRequestSchema = Type.Object(
  { password: Type.String() },
  { ref: 'newAddressRequest', examples: [{ password: 'padN39QkRA2hJ' }] },
)

export type NewAddressRequest = Static<typeof NewAddressRequestSchema>

export const ResendFailedIPNSchema = Type.Object(
  { id: Type.Integer(), ok: Type.Boolean() },
  { ref: 'resendFailedIPN', examples: [{ id: 17766, ok: true }] },
)

export type ResendFailedIPN = Static<typeof ResendFailedIPNSchema>

export const ResendFailedIPNRequestSchema = Type.Object(
  { id: Type.Integer() },
  { ref: 'resendFailedIPNRequest', examples: [{ id: 17766 }] },
)

export type ResendFailedIPNRequest = Static<typeof ResendFailedIPNRequestSchema>

export const SendEthereumSchema = Type.Object(
  {
    amount: Type.String(),
    from: Type.String(),
    ok: Type.Boolean(),
    to: Type.String(),
    txid: Type.String(),
  },
  {
    ref: 'sendEthereum',
    examples: [
      {
        amount: '0.010000000000000000',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        ok: true,
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  },
)

export type SendEthereum = Static<typeof SendEthereumSchema>

export const SendEthereumRequestSchema = Type.Object(
  { amount: Type.Number(), from: Type.String(), password: Type.String(), to: Type.String() },
  {
    ref: 'sendEthereumRequest',
    examples: [
      {
        amount: 0.01,
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  },
)

export type SendEthereumRequest = Static<typeof SendEthereumRequestSchema>

export const SendTokenSchema = Type.Object(
  {
    amount: Type.Integer(),
    contractaddress: Type.String(),
    from: Type.String(),
    identifier: Type.String(),
    ok: Type.Boolean(),
    to: Type.String(),
    txid: Type.String(),
  },
  {
    ref: 'sendToken',
    examples: [
      {
        amount: 5,
        contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        identifier: 'CN562',
        ok: true,
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  },
)

export type SendToken = Static<typeof SendTokenSchema>

export const SendTokenRequestSchema = Type.Object(
  {
    amount: Type.Integer(),
    contractaddress: Type.String(),
    from: Type.String(),
    identifier: Type.String(),
    password: Type.String(),
    to: Type.String(),
  },
  {
    ref: 'sendTokenRequest',
    examples: [
      {
        amount: 5,
        contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        identifier: 'CN562',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  },
)

export type SendTokenRequest = Static<typeof SendTokenRequestSchema>

export const SubscribeAddressSchema = Type.Object(
  {
    contractaddress: Type.String(),
    ethereumaddress: Type.String(),
    ok: Type.Boolean(),
    url: Type.String(),
  },
  {
    ref: 'subscribeAddress',
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type SubscribeAddress = Static<typeof SubscribeAddressSchema>

export const SubscribeAddressRequestSchema = Type.Object(
  { contractaddress: Type.String(), ethereumaddress: Type.String(), url: Type.String() },
  {
    ref: 'subscribeAddressRequest',
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type SubscribeAddressRequest = Static<typeof SubscribeAddressRequestSchema>

export const UnsubscribeAddressSchema = Type.Object(
  {
    contractaddress: Type.String(),
    deleted: Type.Boolean(),
    ethereumaddress: Type.String(),
    ok: Type.Boolean(),
    url: Type.String(),
  },
  {
    ref: 'unsubscribeAddress',
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        deleted: true,
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type UnsubscribeAddress = Static<typeof UnsubscribeAddressSchema>

export const UnsubscribeAddressRequestSchema = Type.Object(
  { contractaddress: Type.String(), ethereumaddress: Type.String(), url: Type.String() },
  {
    ref: 'unsubscribeAddressRequest',
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  },
)

export type UnsubscribeAddressRequest = Static<typeof UnsubscribeAddressRequestSchema>
