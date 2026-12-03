import { Elysia, t } from 'elysia'
import { MeModel } from './model'

export const me = new Elysia()
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: MeModel.getMeResponse200 },
    detail: {
      tags: ['Me'],
      summary: 'Get My User',
      description:
        'Returns metadata about the authenticated User, including a list of vendors for which the user has provided credentials.',
      operationId: 'getMe',
      security: [{ UserAccessToken: [] }],
    },
  })
  .delete('/me/vendors/:vendor', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.disconnectVendorParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Me'],
      summary: 'Disconnect Vendor',
      description:
        "Disconnect a single Vendor from the User's account.\n\nAll stored data about their Vendor account will be deleted, and any vehicles that were provided by that Vendor will disappear from the system.",
      operationId: 'disconnectVendor',
      security: [{ UserAccessToken: [] }],
    },
  })
