import { t, type UnwrapSchema } from 'elysia'

export const TxsModel = {
  getTxsByHashParams: t.Object({ hash: t.String() }),
  getTxsByHashResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashUtxosParams: t.Object({ hash: t.String() }),
  getTxsByHashUtxosResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashUtxosResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashUtxosResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashUtxosResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashUtxosResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashUtxosResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashStakesParams: t.Object({ hash: t.String() }),
  getTxsByHashStakesResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashStakesResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashStakesResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashStakesResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashStakesResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashStakesResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashDelegationsParams: t.Object({ hash: t.String() }),
  getTxsByHashDelegationsResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashDelegationsResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashDelegationsResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashDelegationsResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashDelegationsResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashDelegationsResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashWithdrawalsParams: t.Object({ hash: t.String() }),
  getTxsByHashWithdrawalsResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashWithdrawalsResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashWithdrawalsResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashWithdrawalsResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashWithdrawalsResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashWithdrawalsResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashMirsParams: t.Object({ hash: t.String() }),
  getTxsByHashMirsResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashMirsResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashMirsResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashMirsResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashMirsResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashMirsResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashPool_updatesParams: t.Object({ hash: t.String() }),
  getTxsByHashPool_updatesResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashPool_updatesResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashPool_updatesResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashPool_updatesResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashPool_updatesResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashPool_updatesResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashPool_retiresParams: t.Object({ hash: t.String() }),
  getTxsByHashPool_retiresResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashPool_retiresResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashPool_retiresResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashPool_retiresResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashPool_retiresResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashPool_retiresResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashMetadataParams: t.Object({ hash: t.String() }),
  getTxsByHashMetadataResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashMetadataResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashMetadataResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashMetadataResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashMetadataResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashMetadataResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashMetadataCborParams: t.Object({ hash: t.String() }),
  getTxsByHashMetadataCborResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashMetadataCborResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashMetadataCborResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashMetadataCborResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashMetadataCborResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashMetadataCborResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashRedeemersParams: t.Object({ hash: t.String() }),
  getTxsByHashRedeemersResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashRedeemersResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashRedeemersResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashRedeemersResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashRedeemersResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashRedeemersResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashRequired_signersParams: t.Object({ hash: t.String() }),
  getTxsByHashRequired_signersResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashRequired_signersResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashRequired_signersResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashRequired_signersResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashRequired_signersResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashRequired_signersResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getTxsByHashCborParams: t.Object({ hash: t.String() }),
  getTxsByHashCborResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getTxsByHashCborResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getTxsByHashCborResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getTxsByHashCborResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getTxsByHashCborResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getTxsByHashCborResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
} as const

export type TxsModel = { [k in keyof typeof TxsModel]: UnwrapSchema<(typeof TxsModel)[k]> }
