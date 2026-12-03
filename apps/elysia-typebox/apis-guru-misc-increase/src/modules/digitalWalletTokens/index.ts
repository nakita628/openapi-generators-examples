import { Elysia } from 'elysia'
import {
  DigitalWalletTokenSchema,
  DigitalWalletTokenListSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DigitalWalletTokensModel } from './model'

export const digitalWalletTokens = new Elysia()
  .model({
    DigitalWalletToken: DigitalWalletTokenSchema,
    DigitalWalletTokenList: DigitalWalletTokenListSchema,
    Error: ErrorSchema,
  })
  .get('/digital_wallet_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: DigitalWalletTokensModel.list_digital_wallet_tokensQuery,
    response: { 200: 'DigitalWalletTokenList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Digital Wallet Tokens',
      operationId: 'list_digital_wallet_tokens',
    },
  })
  .get('/digital_wallet_tokens/:digital_wallet_token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DigitalWalletTokensModel.retrieve_a_digital_wallet_tokenParams,
    response: { 200: 'DigitalWalletToken', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Digital Wallet Token',
      operationId: 'retrieve_a_digital_wallet_token',
    },
  })
