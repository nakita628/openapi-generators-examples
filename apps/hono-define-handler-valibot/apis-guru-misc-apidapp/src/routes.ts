import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.object({})

export type Empty = v.InferOutput<typeof EmptySchema>

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}

export const optionsHandler = defineHandler({ response: EmptySchema })

export const postAccountHandler = defineHandler({ response: EmptySchema })

export const optionsAccountHandler = defineHandler({ response: EmptySchema })

export const getAccountIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsAccountIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const getBlockHandler = defineHandler({ response: EmptySchema })

export const optionsBlockHandler = defineHandler({ response: EmptySchema })

export const getBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const getBlockIdTransactionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsBlockIdTransactionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const getBlockIdTransactionIndexHandler = defineHandler({
  param: v.object({ index: v.string(), id: v.string() }),
  response: EmptySchema,
})

export const optionsBlockIdTransactionIndexHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  response: EmptySchema,
})

export const getBlockchainHandler = defineHandler({ response: EmptySchema })

export const optionsBlockchainHandler = defineHandler({ response: EmptySchema })

export const getBlockchainIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsBlockchainIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const postContractHandler = defineHandler({ response: EmptySchema })

export const optionsContractHandler = defineHandler({ response: EmptySchema })

export const getContractIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const postContractIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsContractIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsEchoHandler = defineHandler({ response: EmptySchema })

export const getErc20Handler = defineHandler({ response: EmptySchema })

export const postErc20Handler = defineHandler({ response: EmptySchema })

export const optionsErc20Handler = defineHandler({ response: EmptySchema })

export const getErc20AddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: EmptySchema,
})

export const postErc20AddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: EmptySchema,
})

export const optionsErc20AddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: EmptySchema,
})

export const getKeyHandler = defineHandler({
  query: v.partial(v.object({ token: v.string() })),
  response: EmptySchema,
})

export const postKeyHandler = defineHandler({ response: EmptySchema })

export const optionsKeyHandler = defineHandler({ response: EmptySchema })

export const deleteKeyKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: EmptySchema,
})

export const optionsKeyKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: EmptySchema,
})

export const postTransactionHandler = defineHandler({ response: EmptySchema })

export const optionsTransactionHandler = defineHandler({ response: EmptySchema })

export const getTransactionHashHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  response: EmptySchema,
})

export const optionsTransactionHashHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  response: EmptySchema,
})

export const getTransactionHashReceiptHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  response: EmptySchema,
})

export const optionsTransactionHashReceiptHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  response: EmptySchema,
})

export const getVersionHandler = defineHandler({ response: EmptySchema })

export const optionsVersionHandler = defineHandler({ response: EmptySchema })

export const getWalletHandler = defineHandler({ response: EmptySchema })

export const postWalletHandler = defineHandler({ response: EmptySchema })

export const optionsWalletHandler = defineHandler({ response: EmptySchema })

export const getWalletAccountHandler = defineHandler({ response: EmptySchema })

export const postWalletAccountHandler = defineHandler({ response: EmptySchema })

export const optionsWalletAccountHandler = defineHandler({ response: EmptySchema })

export const getWalletAccountIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsWalletAccountIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdContractHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdErc20Handler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdPayHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})

export const optionsWalletAccountIdPayHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmptySchema,
})
