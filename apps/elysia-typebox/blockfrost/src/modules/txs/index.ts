import { Elysia } from 'elysia'
import {
  TxContentSchema,
  TxContentCborSchema,
  TxContentDelegationsSchema,
  TxContentMetadataSchema,
  TxContentMetadataCborSchema,
  TxContentMirsSchema,
  TxContentPoolCertsSchema,
  TxContentPoolRetiresSchema,
  TxContentRedeemersSchema,
  TxContentRequiredSignersSchema,
  TxContentStakeAddrSchema,
  TxContentUtxoSchema,
  TxContentWithdrawalsSchema,
} from '../../components/schemas'
import { TxsModel } from './model'

export const txs = new Elysia()
  .model({
    TxContent: TxContentSchema,
    TxContentCbor: TxContentCborSchema,
    TxContentDelegations: TxContentDelegationsSchema,
    TxContentMetadata: TxContentMetadataSchema,
    TxContentMetadataCbor: TxContentMetadataCborSchema,
    TxContentMirs: TxContentMirsSchema,
    TxContentPoolCerts: TxContentPoolCertsSchema,
    TxContentPoolRetires: TxContentPoolRetiresSchema,
    TxContentRedeemers: TxContentRedeemersSchema,
    TxContentRequiredSigners: TxContentRequiredSignersSchema,
    TxContentStakeAddr: TxContentStakeAddrSchema,
    TxContentUtxo: TxContentUtxoSchema,
    TxContentWithdrawals: TxContentWithdrawalsSchema,
  })
  .get('/txs/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashParams,
    response: {
      200: 'TxContent',
      400: TxsModel.getTxsByHashResponse400,
      403: TxsModel.getTxsByHashResponse403,
      404: TxsModel.getTxsByHashResponse404,
      418: TxsModel.getTxsByHashResponse418,
      429: TxsModel.getTxsByHashResponse429,
      500: TxsModel.getTxsByHashResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Specific transaction',
      description: 'Return content of the requested transaction.',
      operationId: 'getTxsByHash',
    },
  })
  .get('/txs/:hash/utxos', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashUtxosParams,
    response: {
      200: 'TxContentUtxo',
      400: TxsModel.getTxsByHashUtxosResponse400,
      403: TxsModel.getTxsByHashUtxosResponse403,
      404: TxsModel.getTxsByHashUtxosResponse404,
      418: TxsModel.getTxsByHashUtxosResponse418,
      429: TxsModel.getTxsByHashUtxosResponse429,
      500: TxsModel.getTxsByHashUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction UTXOs',
      description: 'Return the inputs and UTXOs of the specific transaction.',
      operationId: 'getTxsByHashUtxos',
    },
  })
  .get('/txs/:hash/stakes', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashStakesParams,
    response: {
      200: 'TxContentStakeAddr',
      400: TxsModel.getTxsByHashStakesResponse400,
      403: TxsModel.getTxsByHashStakesResponse403,
      404: TxsModel.getTxsByHashStakesResponse404,
      418: TxsModel.getTxsByHashStakesResponse418,
      429: TxsModel.getTxsByHashStakesResponse429,
      500: TxsModel.getTxsByHashStakesResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake addresses certificates',
      description:
        'Obtain information about (de)registration of stake addresses within a transaction.\n',
      operationId: 'getTxsByHashStakes',
    },
  })
  .get('/txs/:hash/delegations', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashDelegationsParams,
    response: {
      200: 'TxContentDelegations',
      400: TxsModel.getTxsByHashDelegationsResponse400,
      403: TxsModel.getTxsByHashDelegationsResponse403,
      404: TxsModel.getTxsByHashDelegationsResponse404,
      418: TxsModel.getTxsByHashDelegationsResponse418,
      429: TxsModel.getTxsByHashDelegationsResponse429,
      500: TxsModel.getTxsByHashDelegationsResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction delegation certificates',
      description: 'Obtain information about delegation certificates of a specific transaction.\n',
      operationId: 'getTxsByHashDelegations',
    },
  })
  .get('/txs/:hash/withdrawals', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashWithdrawalsParams,
    response: {
      200: 'TxContentWithdrawals',
      400: TxsModel.getTxsByHashWithdrawalsResponse400,
      403: TxsModel.getTxsByHashWithdrawalsResponse403,
      404: TxsModel.getTxsByHashWithdrawalsResponse404,
      418: TxsModel.getTxsByHashWithdrawalsResponse418,
      429: TxsModel.getTxsByHashWithdrawalsResponse429,
      500: TxsModel.getTxsByHashWithdrawalsResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction withdrawal',
      description: 'Obtain information about withdrawals of a specific transaction.',
      operationId: 'getTxsByHashWithdrawals',
    },
  })
  .get('/txs/:hash/mirs', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashMirsParams,
    response: {
      200: 'TxContentMirs',
      400: TxsModel.getTxsByHashMirsResponse400,
      403: TxsModel.getTxsByHashMirsResponse403,
      404: TxsModel.getTxsByHashMirsResponse404,
      418: TxsModel.getTxsByHashMirsResponse418,
      429: TxsModel.getTxsByHashMirsResponse429,
      500: TxsModel.getTxsByHashMirsResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction MIRs',
      description:
        'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
      operationId: 'getTxsByHashMirs',
    },
  })
  .get('/txs/:hash/pool_updates', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashPool_updatesParams,
    response: {
      200: 'TxContentPoolCerts',
      400: TxsModel.getTxsByHashPool_updatesResponse400,
      403: TxsModel.getTxsByHashPool_updatesResponse403,
      404: TxsModel.getTxsByHashPool_updatesResponse404,
      418: TxsModel.getTxsByHashPool_updatesResponse418,
      429: TxsModel.getTxsByHashPool_updatesResponse429,
      500: TxsModel.getTxsByHashPool_updatesResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool registration and update certificates',
      description:
        'Obtain information about stake pool registration and update certificates of a specific transaction.\n',
      operationId: 'getTxsByHashPool_updates',
    },
  })
  .get('/txs/:hash/pool_retires', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashPool_retiresParams,
    response: {
      200: 'TxContentPoolRetires',
      400: TxsModel.getTxsByHashPool_retiresResponse400,
      403: TxsModel.getTxsByHashPool_retiresResponse403,
      404: TxsModel.getTxsByHashPool_retiresResponse404,
      418: TxsModel.getTxsByHashPool_retiresResponse418,
      429: TxsModel.getTxsByHashPool_retiresResponse429,
      500: TxsModel.getTxsByHashPool_retiresResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool retirement certificates',
      description:
        'Obtain information about stake pool retirements within a specific transaction.\n',
      operationId: 'getTxsByHashPool_retires',
    },
  })
  .get('/txs/:hash/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashMetadataParams,
    response: {
      200: 'TxContentMetadata',
      400: TxsModel.getTxsByHashMetadataResponse400,
      403: TxsModel.getTxsByHashMetadataResponse403,
      404: TxsModel.getTxsByHashMetadataResponse404,
      418: TxsModel.getTxsByHashMetadataResponse418,
      429: TxsModel.getTxsByHashMetadataResponse429,
      500: TxsModel.getTxsByHashMetadataResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata',
      description: 'Obtain the transaction metadata.',
      operationId: 'getTxsByHashMetadata',
    },
  })
  .get('/txs/:hash/metadata/cbor', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashMetadataCborParams,
    response: {
      200: 'TxContentMetadataCbor',
      400: TxsModel.getTxsByHashMetadataCborResponse400,
      403: TxsModel.getTxsByHashMetadataCborResponse403,
      404: TxsModel.getTxsByHashMetadataCborResponse404,
      418: TxsModel.getTxsByHashMetadataCborResponse418,
      429: TxsModel.getTxsByHashMetadataCborResponse429,
      500: TxsModel.getTxsByHashMetadataCborResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata in CBOR',
      description: 'Obtain the transaction metadata in CBOR.',
      operationId: 'getTxsByHashMetadataCbor',
    },
  })
  .get('/txs/:hash/redeemers', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashRedeemersParams,
    response: {
      200: 'TxContentRedeemers',
      400: TxsModel.getTxsByHashRedeemersResponse400,
      403: TxsModel.getTxsByHashRedeemersResponse403,
      404: TxsModel.getTxsByHashRedeemersResponse404,
      418: TxsModel.getTxsByHashRedeemersResponse418,
      429: TxsModel.getTxsByHashRedeemersResponse429,
      500: TxsModel.getTxsByHashRedeemersResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction redeemers',
      description: 'Obtain the transaction redeemers.',
      operationId: 'getTxsByHashRedeemers',
    },
  })
  .get('/txs/:hash/required_signers', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashRequired_signersParams,
    response: {
      200: 'TxContentRequiredSigners',
      400: TxsModel.getTxsByHashRequired_signersResponse400,
      403: TxsModel.getTxsByHashRequired_signersResponse403,
      404: TxsModel.getTxsByHashRequired_signersResponse404,
      418: TxsModel.getTxsByHashRequired_signersResponse418,
      429: TxsModel.getTxsByHashRequired_signersResponse429,
      500: TxsModel.getTxsByHashRequired_signersResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction required signers',
      description: 'Obtain the extra transaction witnesses.',
      operationId: 'getTxsByHashRequired_signers',
    },
  })
  .get('/txs/:hash/cbor', ({ params }) => { throw new Error('Not implemented') }, {
    params: TxsModel.getTxsByHashCborParams,
    response: {
      200: 'TxContentCbor',
      400: TxsModel.getTxsByHashCborResponse400,
      403: TxsModel.getTxsByHashCborResponse403,
      404: TxsModel.getTxsByHashCborResponse404,
      418: TxsModel.getTxsByHashCborResponse418,
      429: TxsModel.getTxsByHashCborResponse429,
      500: TxsModel.getTxsByHashCborResponse500,
    },
    detail: {
      tags: ['Cardano » Transactions'],
      summary: 'Transaction CBOR',
      description: 'Obtain the CBOR serialized transaction',
      operationId: 'getTxsByHashCbor',
    },
  })
