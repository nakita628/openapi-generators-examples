import { t } from 'elysia'

export const AddressSchema = t.Object(
  { ethereumaddress: t.String() },
  { example: { ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }, title: 'Address' },
)

export const CipherparamsSchema = t.Object(
  { iv: t.String() },
  { example: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' }, title: 'Cipherparams' },
)

export const KdfparamsSchema = t.Object(
  {
    dklen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    n: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    p: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    r: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salt: t.String(),
  },
  {
    example: {
      dklen: 32,
      n: 131072,
      p: 1,
      r: 8,
      salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
    },
    title: 'Kdfparams',
  },
)

export const CryptoSchema = t.Object(
  {
    cipher: t.String(),
    cipherparams: CipherparamsSchema,
    ciphertext: t.String(),
    kdf: t.String(),
    kdfparams: KdfparamsSchema,
    mac: t.String(),
  },
  {
    example: {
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
    title: 'Crypto',
  },
)

export const ContentSchema = t.Object(
  {
    address: t.String(),
    crypto: CryptoSchema,
    id: t.String(),
    version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Content',
  },
)

export const FailedIpnSchema = t.Object(
  {
    action: t.String(),
    amount: t.String(),
    contractaddress: t.String(),
    ethereumaddress: t.String(),
    id: t.String(),
    timestamp: t.String(),
    url: t.String(),
  },
  {
    example: {
      action: 'deposit',
      amount: '496588.7771277759',
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      id: '17766',
      timestamp: '2020-09-19 14:33:01',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'FailedIpn',
  },
)

export const IpnSchema = t.Object(
  { contractaddress: t.String(), ethereumaddress: t.String(), url: t.String() },
  {
    example: {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'Ipn',
  },
)

export const TransactionSchema = t.Object(
  {
    amount: t.String(),
    block_number: t.String(),
    contract_address: t.String(),
    from: t.String(),
    gas: t.String(),
    gas_price: t.String(),
    to: t.String(),
    token_decimals: t.String(),
    token_name: t.String(),
    token_supply: t.String(),
    token_symbol: t.String(),
    txid: t.String(),
    type: t.String(),
  },
  {
    example: {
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
    title: 'Transaction',
  },
)

export const ClearAddressSchema = t.Object(
  {
    amount: t.Number(),
    ethereumaddress: t.String(),
    gas: t.Number(),
    newaddress: t.String(),
    ok: t.Boolean(),
    total: t.String(),
    txid: t.String(),
  },
  {
    example: {
      amount: 0.02300916225,
      ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      gas: 0.0025199999999999997,
      newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      ok: true,
      total: '0.025529162250000000',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
    title: 'clearAddress',
  },
)

export const ClearAddressRequestSchema = t.Object(
  { ethereumaddress: t.String(), newaddress: t.String(), password: t.String() },
  {
    example: {
      ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      password: 'padN39QkRA2hJ',
    },
    title: 'clearAddressRequest',
  },
)

export const DeleteAddressSchema = t.Object(
  { deleted: t.Boolean(), ethereumaddress: t.String(), ok: t.Boolean() },
  {
    example: {
      deleted: true,
      ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
    },
    title: 'deleteAddress',
  },
)

export const DeleteAddressRequestSchema = t.Object(
  { ethereumaddress: t.String(), password: t.String() },
  {
    example: {
      ethereumaddress: '0x71892689ed0d79d88ab6ea3783b571b8ece9bee3',
      password: 'padN39QkRA2hJ',
    },
    title: 'deleteAddressRequest',
  },
)

export const ExportAddressSchema = t.Object(
  { content: t.String(), filename: t.String(), ok: t.Boolean() },
  {
    example: {
      content:
        "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
      filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
    },
    title: 'exportAddress',
  },
)

export const ExportAddressRequestSchema = t.Object(
  { ethaddress: t.String(), password: t.String() },
  {
    example: {
      ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      password: 'padN39QkRA2hJ',
    },
    title: 'exportAddressRequest',
  },
)

export const GetBlockSchema = t.Object(
  {
    block_number: t.String(),
    difficulty: t.String(),
    gas_limit: t.String(),
    gas_used: t.String(),
    hash: t.String(),
    miner: t.String(),
    ok: t.Boolean(),
    parent_hash: t.String(),
    size_in_bytes: t.String(),
    time_stamp: t.String(),
    transactions_count: t.String(),
  },
  {
    example: {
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
    title: 'getBlock',
  },
)

export const GetBlockRequestSchema = t.Object(
  { block: t.String() },
  { example: { block: '5000000' }, title: 'getBlockRequest' },
)

export const GetEthereumBalanceSchema = t.Object(
  { balance: t.Number(), ethereumaddress: t.String(), ok: t.Boolean() },
  {
    example: {
      balance: 0.009956019840987648,
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      ok: true,
    },
    title: 'getEthereumBalance',
  },
)

export const GetEthereumBalanceRequestSchema = t.Object(
  { ethereumaddress: t.String() },
  {
    example: { ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce' },
    title: 'getEthereumBalanceRequest',
  },
)

export const GetExchangeRateSchema = t.Object(
  { currency: t.String(), ok: t.Boolean(), rate: t.Number() },
  { example: { currency: 'eur', ok: true, rate: 321.2 }, title: 'getExchangeRate' },
)

export const GetExchangeRateRequestSchema = t.Object(
  { currency: t.String() },
  { example: { currency: 'eur' }, title: 'getExchangeRateRequest' },
)

export const GetGasPriceSchema = t.Object(
  {
    gasprice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ok: t.Boolean(),
  },
  { example: { gasprice: 70, ok: true }, title: 'getGasPrice' },
)

export const GetLastBlockNumberSchema = t.Object(
  {
    blocknumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ok: t.Boolean(),
  },
  { example: { blocknumber: 10892021, ok: true }, title: 'getLastBlockNumber' },
)

export const GetTokenSchema = t.Object(
  {
    contractaddress: t.String(),
    decimals: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String(),
    ok: t.Boolean(),
    supply: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    symbol: t.String(),
  },
  {
    example: {
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      decimals: 2,
      name: 'Bitfranken',
      ok: true,
      supply: 76507131570,
      symbol: 'BIFRA',
    },
    title: 'getToken',
  },
)

export const GetTokenBalanceSchema = t.Object(
  {
    balance: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    contractaddress: t.String(),
    ethereumaddress: t.String(),
    ok: t.Boolean(),
  },
  {
    example: {
      balance: 9980,
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      ok: true,
    },
    title: 'getTokenBalance',
  },
)

export const GetTokenBalanceRequestSchema = t.Object(
  { contractaddress: t.String(), ethereumaddress: t.String() },
  {
    example: {
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
    },
    title: 'getTokenBalanceRequest',
  },
)

export const GetTokenRequestSchema = t.Object(
  { contractaddress: t.String() },
  {
    example: { contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915' },
    title: 'getTokenRequest',
  },
)

export const GetTransactionsSchema = t.Object(
  { ok: t.Boolean(), transactions: t.Array(TransactionSchema) },
  {
    example: {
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
    title: 'getTransactions',
  },
)

export const GetTransactionsRequestSchema = t.Object(
  { txid: t.String() },
  {
    example: { txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b' },
    title: 'getTransactionsRequest',
  },
)

export const ImportAddressSchema = t.Object(
  { ethaddress: t.String(), filename: t.String(), ok: t.Boolean() },
  {
    example: {
      ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
    },
    title: 'importAddress',
  },
)

export const ImportAddressRequestSchema = t.Object(
  { content: ContentSchema, filename: t.String(), password: t.String() },
  {
    example: {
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
    title: 'importAddressRequest',
  },
)

export const ListAddressesSchema = t.Object(
  { addresses: t.Array(AddressSchema), ok: t.Boolean() },
  {
    example: {
      addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }],
      ok: true,
    },
    title: 'listAddresses',
  },
)

export const ListFailedIPNsSchema = t.Object(
  { failed_ipns: t.Array(FailedIpnSchema), ok: t.Boolean() },
  {
    example: {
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
    title: 'listFailedIPNs',
  },
)

export const ListSubscribedAddressesSchema = t.Object(
  { ipns: t.Array(IpnSchema), ok: t.Boolean() },
  {
    example: {
      ipns: [
        {
          contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
          ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
          url: 'https://yoururl.com/ipnreceiver.php',
        },
      ],
      ok: true,
    },
    title: 'listSubscribedAddresses',
  },
)

export const NewAddressSchema = t.Object(
  { ethereumaddress: t.String(), ok: t.Boolean(), password: t.String() },
  {
    example: {
      ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
      password: 'padN39QkRA2hJ',
    },
    title: 'newAddress',
  },
)

export const NewAddressRequestSchema = t.Object(
  { password: t.String() },
  { example: { password: 'padN39QkRA2hJ' }, title: 'newAddressRequest' },
)

export const ResendFailedIPNSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ok: t.Boolean(),
  },
  { example: { id: 17766, ok: true }, title: 'resendFailedIPN' },
)

export const ResendFailedIPNRequestSchema = t.Object(
  { id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { id: 17766 }, title: 'resendFailedIPNRequest' },
)

export const SendEthereumSchema = t.Object(
  { amount: t.String(), from: t.String(), ok: t.Boolean(), to: t.String(), txid: t.String() },
  {
    example: {
      amount: '0.010000000000000000',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      ok: true,
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
    title: 'sendEthereum',
  },
)

export const SendEthereumRequestSchema = t.Object(
  { amount: t.Number(), from: t.String(), password: t.String(), to: t.String() },
  {
    example: {
      amount: 0.01,
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      password: 'padN39QkRA2hJ',
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
    },
    title: 'sendEthereumRequest',
  },
)

export const SendTokenSchema = t.Object(
  {
    amount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    contractaddress: t.String(),
    from: t.String(),
    identifier: t.String(),
    ok: t.Boolean(),
    to: t.String(),
    txid: t.String(),
  },
  {
    example: {
      amount: 5,
      contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      identifier: 'CN562',
      ok: true,
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
    title: 'sendToken',
  },
)

export const SendTokenRequestSchema = t.Object(
  {
    amount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    contractaddress: t.String(),
    from: t.String(),
    identifier: t.String(),
    password: t.String(),
    to: t.String(),
  },
  {
    example: {
      amount: 5,
      contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      identifier: 'CN562',
      password: 'padN39QkRA2hJ',
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
    },
    title: 'sendTokenRequest',
  },
)

export const SubscribeAddressSchema = t.Object(
  { contractaddress: t.String(), ethereumaddress: t.String(), ok: t.Boolean(), url: t.String() },
  {
    example: {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      ok: true,
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'subscribeAddress',
  },
)

export const SubscribeAddressRequestSchema = t.Object(
  { contractaddress: t.String(), ethereumaddress: t.String(), url: t.String() },
  {
    example: {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'subscribeAddressRequest',
  },
)

export const UnsubscribeAddressSchema = t.Object(
  {
    contractaddress: t.String(),
    deleted: t.Boolean(),
    ethereumaddress: t.String(),
    ok: t.Boolean(),
    url: t.String(),
  },
  {
    example: {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      deleted: true,
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      ok: true,
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'unsubscribeAddress',
  },
)

export const UnsubscribeAddressRequestSchema = t.Object(
  { contractaddress: t.String(), ethereumaddress: t.String(), url: t.String() },
  {
    example: {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
    title: 'unsubscribeAddressRequest',
  },
)
