import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const EmptySchema = Schema.Struct({})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}

export const optionsHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const postAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const optionsBlockHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockIdTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsBlockIdTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockIdTransactionIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsBlockIdTransactionIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockchainHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsBlockchainHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBlockchainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsBlockchainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postContractHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsContractHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getContractIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postContractIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsContractIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsEchoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getErc20Handler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const postErc20Handler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const optionsErc20Handler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getErc20AddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postErc20AddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsErc20AddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postKeyHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const optionsKeyHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const deleteKeyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsKeyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postTransactionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsTransactionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getTransactionHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsTransactionHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getTransactionHashReceiptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsTransactionHashReceiptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getVersionHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const optionsVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getWalletHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const postWalletHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmptySchema) })

export const optionsWalletHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getWalletAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postWalletAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsWalletAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getWalletAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsWalletAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postWalletAccountIdContractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postWalletAccountIdErc20Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postWalletAccountIdPayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const optionsWalletAccountIdPayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
