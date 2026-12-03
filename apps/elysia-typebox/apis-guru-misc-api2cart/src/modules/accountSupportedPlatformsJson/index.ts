import { Elysia } from 'elysia'
import { AccountSupportedPlatformsJsonModel } from './model'

export const accountSupportedPlatformsJson = new Elysia().get(
  '/account.supported_platforms.json',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: AccountSupportedPlatformsJsonModel.AccountSupportedPlatformsResponse200 },
    detail: {
      tags: ['account'],
      description: 'Get list of supported platforms',
      operationId: 'AccountSupportedPlatforms',
      security: [{ api_key: [] }],
    },
  },
)
