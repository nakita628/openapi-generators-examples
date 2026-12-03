import { Hono } from 'hono'
import {
  getEthV1KeystoresHandler,
  postEthV1KeystoresHandler,
  deleteEthV1KeystoresHandler,
  getEthV1RemotekeysHandler,
  postEthV1RemotekeysHandler,
  deleteEthV1RemotekeysHandler,
  getEthV1ValidatorPubkeyBuilderConfigHandler,
  postEthV1ValidatorPubkeyBuilderConfigHandler,
  deleteEthV1ValidatorPubkeyBuilderConfigHandler,
  getEthV1ValidatorPubkeyFeerecipientHandler,
  postEthV1ValidatorPubkeyFeerecipientHandler,
  deleteEthV1ValidatorPubkeyFeerecipientHandler,
  getEthV1ValidatorPubkeyGasLimitHandler,
  postEthV1ValidatorPubkeyGasLimitHandler,
  deleteEthV1ValidatorPubkeyGasLimitHandler,
  getEthV1ValidatorPubkeyGraffitiHandler,
  postEthV1ValidatorPubkeyGraffitiHandler,
  deleteEthV1ValidatorPubkeyGraffitiHandler,
  postEthV1ValidatorPubkeyVoluntaryExitHandler,
} from '../routes'

export const ethHandler = new Hono()
  .get(
    '/eth/v1/keystores',
    getEthV1KeystoresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/keystores',
    postEthV1KeystoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/keystores',
    deleteEthV1KeystoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/remotekeys',
    getEthV1RemotekeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/remotekeys',
    postEthV1RemotekeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/remotekeys',
    deleteEthV1RemotekeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    getEthV1ValidatorPubkeyBuilderConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    postEthV1ValidatorPubkeyBuilderConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    deleteEthV1ValidatorPubkeyBuilderConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    getEthV1ValidatorPubkeyFeerecipientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    postEthV1ValidatorPubkeyFeerecipientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    deleteEthV1ValidatorPubkeyFeerecipientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    getEthV1ValidatorPubkeyGasLimitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    postEthV1ValidatorPubkeyGasLimitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    deleteEthV1ValidatorPubkeyGasLimitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    getEthV1ValidatorPubkeyGraffitiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    postEthV1ValidatorPubkeyGraffitiHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    deleteEthV1ValidatorPubkeyGraffitiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    postEthV1ValidatorPubkeyVoluntaryExitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
