import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z.object({})

export type Empty = z.infer<typeof EmptySchema>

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
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsAccountIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const getBlockHandler = defineHandler({ response: EmptySchema })

export const optionsBlockHandler = defineHandler({ response: EmptySchema })

export const getBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const getBlockIdTransactionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsBlockIdTransactionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const getBlockIdTransactionIndexHandler = defineHandler({
  param: z.object({ index: z.string(), id: z.string() }),
  response: EmptySchema,
})

export const optionsBlockIdTransactionIndexHandler = defineHandler({
  param: z.object({ id: z.string(), index: z.string() }),
  response: EmptySchema,
})

export const getBlockchainHandler = defineHandler({ response: EmptySchema })

export const optionsBlockchainHandler = defineHandler({ response: EmptySchema })

export const getBlockchainIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsBlockchainIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const postContractHandler = defineHandler({ response: EmptySchema })

export const optionsContractHandler = defineHandler({ response: EmptySchema })

export const getContractIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const postContractIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsContractIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsEchoHandler = defineHandler({ response: EmptySchema })

export const getErc20Handler = defineHandler({ response: EmptySchema })

export const postErc20Handler = defineHandler({ response: EmptySchema })

export const optionsErc20Handler = defineHandler({ response: EmptySchema })

export const getErc20AddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: EmptySchema,
})

export const postErc20AddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: EmptySchema,
})

export const optionsErc20AddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: EmptySchema,
})

export const getKeyHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional() }),
  response: EmptySchema,
})

export const postKeyHandler = defineHandler({ response: EmptySchema })

export const optionsKeyHandler = defineHandler({ response: EmptySchema })

export const deleteKeyKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: EmptySchema,
})

export const optionsKeyKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: EmptySchema,
})

export const postTransactionHandler = defineHandler({ response: EmptySchema })

export const optionsTransactionHandler = defineHandler({ response: EmptySchema })

export const getTransactionHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: EmptySchema,
})

export const optionsTransactionHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: EmptySchema,
})

export const getTransactionHashReceiptHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  response: EmptySchema,
})

export const optionsTransactionHashReceiptHandler = defineHandler({
  param: z.object({ hash: z.string() }),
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
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsWalletAccountIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdContractHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdErc20Handler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const postWalletAccountIdPayHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})

export const optionsWalletAccountIdPayHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmptySchema,
})
