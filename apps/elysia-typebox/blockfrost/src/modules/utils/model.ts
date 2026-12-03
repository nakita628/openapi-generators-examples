import { t, type UnwrapSchema } from 'elysia'

export const UtilsModel = {
  getUtilsAddressesXpubByXpubByRoleByIndexParams: t.Object({
    xpub: t.String(),
    role: t.Integer({ maximum: 9007199254740991 }),
    index: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getUtilsAddressesXpubByXpubByRoleByIndexResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  postUtilsTxsEvaluateQuery: t.Object({ version: t.Optional(t.Number({ default: 5 })) }),
  postUtilsTxsEvaluateHeaders: t.Object({ 'content-type': t.Literal('application/cbor') }),
  postUtilsTxsEvaluateResponse200: t.Object({}),
  postUtilsTxsEvaluateResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  postUtilsTxsEvaluateResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  postUtilsTxsEvaluateResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  postUtilsTxsEvaluateResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  postUtilsTxsEvaluateResponse425: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
    error: t.String({ example: 'Mempool Full' }),
    message: t.String({ example: 'Mempool is full, please try resubmitting again later.' }),
  }),
  postUtilsTxsEvaluateResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  postUtilsTxsEvaluateResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  postUtilsTxsEvaluateUtxosQuery: t.Object({ version: t.Optional(t.Number({ default: 5 })) }),
  postUtilsTxsEvaluateUtxosHeaders: t.Object({ 'content-type': t.Literal('application/json') }),
  postUtilsTxsEvaluateUtxosBody: t.Object({
    cbor: t.String({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
    additionalUtxoSet: t.Optional(
      t.Array(
        t.Array(
          t.Union([
            t.Object(
              {
                txId: t.Optional(t.String({ description: 'Transaction hash for the input' })),
                index: t.Optional(
                  t.Number({ description: 'Index of the output within the transaction' }),
                ),
              },
              { description: 'TxIn' },
            ),
            t.Object(
              {
                address: t.String({ description: 'Output address' }),
                value: t.Object({
                  coins: t.Number({ description: 'Lovelace amount' }),
                  assets: t.Optional(
                    t.Record(t.String(), t.Number(), { description: 'Assets amount' }),
                  ),
                }),
                datum_hash: t.Optional(t.String()),
                datum: t.Optional(t.Object({})),
                script: t.Optional(t.Object({})),
              },
              { description: 'TxOut' },
            ),
          ]),
          { minItems: 2, maxItems: 2 },
        ),
        {
          description:
            'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
        },
      ),
    ),
  }),
  postUtilsTxsEvaluateUtxosResponse200: t.Object({}),
  postUtilsTxsEvaluateUtxosResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse425: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
    error: t.String({ example: 'Mempool Full' }),
    message: t.String({ example: 'Mempool is full, please try resubmitting again later.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  postUtilsTxsEvaluateUtxosResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
} as const

export type UtilsModel = { [k in keyof typeof UtilsModel]: UnwrapSchema<(typeof UtilsModel)[k]> }
