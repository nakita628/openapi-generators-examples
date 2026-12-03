import { t, type UnwrapSchema } from 'elysia'

export const TxModel = {
  postTxSubmitResponse200: t.String({
    pattern: '^[0-9a-fA-F]*$',
    minLength: 64,
    maxLength: 64,
    example: 'd1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908',
  }),
  postTxSubmitResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  postTxSubmitResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  postTxSubmitResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  postTxSubmitResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  postTxSubmitResponse425: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
    error: t.String({ example: 'Mempool Full' }),
    message: t.String({ example: 'Mempool is full, please try resubmitting again later.' }),
  }),
  postTxSubmitResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  postTxSubmitResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
} as const

export type TxModel = { [k in keyof typeof TxModel]: UnwrapSchema<(typeof TxModel)[k]> }
