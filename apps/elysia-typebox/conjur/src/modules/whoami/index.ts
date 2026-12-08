import { Elysia, t } from 'elysia'
import { WhoamiModel } from './model'

export const whoami = new Elysia().get('/whoami', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: WhoamiModel.whoAmIHeaders,
  response: { 200: WhoamiModel.whoAmIResponse200, 400: t.Void(), 401: t.Void() },
  detail: {
    tags: ['status'],
    summary: 'Provides information about the client making an API request.',
    description:
      'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
    operationId: 'whoAmI',
    security: [{ conjurAuth: [] }],
  },
})
