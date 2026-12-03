import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EmptySchema = type({})

export type Empty = typeof EmptySchema.infer

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}

export const optionsHandler = defineHandler({ response: { '~standard': EmptySchema['~standard'] } })

export const postAccountHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsAccountHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getAccountIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsAccountIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockIdTransactionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockIdTransactionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockIdTransactionIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string', id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockIdTransactionIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockchainHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockchainHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getBlockchainIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsBlockchainIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postContractHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsContractHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getContractIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postContractIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsContractIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsEchoHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getErc20Handler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const postErc20Handler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsErc20Handler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getErc20AddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postErc20AddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsErc20AddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getKeyHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postKeyHandler = defineHandler({ response: { '~standard': EmptySchema['~standard'] } })

export const optionsKeyHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const deleteKeyKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsKeyKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postTransactionHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsTransactionHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getTransactionHashHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsTransactionHashHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getTransactionHashReceiptHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsTransactionHashReceiptHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsVersionHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getWalletHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const postWalletHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsWalletHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getWalletAccountHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const postWalletAccountHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsWalletAccountHandler = defineHandler({
  response: { '~standard': EmptySchema['~standard'] },
})

export const getWalletAccountIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsWalletAccountIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postWalletAccountIdContractHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postWalletAccountIdErc20Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postWalletAccountIdPayHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsWalletAccountIdPayHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})
