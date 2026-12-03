import { Elysia } from 'elysia'
import {
  BlockUsersDataSchema,
  BlockUsersResultSchema,
  BlockedUserSchema,
  BlockedUserOperationSchema,
  GetBlockedUsersDataSchema,
  PaginationCursorsSchema,
  PagingSchema,
  UnblockUsersDataSchema,
  UnblockUsersResultSchema,
} from '../../components/schemas'
import { BlockUsersModel } from './model'

export const blockUsers = new Elysia()
  .model({
    BlockUsersData: BlockUsersDataSchema,
    BlockUsersResult: BlockUsersResultSchema,
    BlockedUser: BlockedUserSchema,
    BlockedUserOperation: BlockedUserOperationSchema,
    GetBlockedUsersData: GetBlockedUsersDataSchema,
    PaginationCursors: PaginationCursorsSchema,
    Paging: PagingSchema,
    UnblockUsersData: UnblockUsersDataSchema,
    UnblockUsersResult: UnblockUsersResultSchema,
  })
  .get('/:Version/:Phone-Number-ID/block_users', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BlockUsersModel.getBlockedUsersParams,
    headers: BlockUsersModel.getBlockedUsersHeaders,
    response: { 200: 'GetBlockedUsersData' },
    detail: {
      tags: ['Block Users'],
      summary: 'Get blocked users',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [GET WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Reading)',
      operationId: 'getBlockedUsers',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/block_users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BlockUsersModel.blockUserSParams,
    headers: BlockUsersModel.blockUserSHeaders,
    body: BlockUsersModel.blockUserSBody,
    response: { 200: 'BlockUsersData' },
    detail: {
      tags: ['Block Users'],
      summary: 'Block user(s)',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [POST WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Creating)',
      operationId: 'blockUserS',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:Phone-Number-ID/block_users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BlockUsersModel.unblockUserSParams,
    headers: BlockUsersModel.unblockUserSHeaders,
    body: BlockUsersModel.unblockUserSBody,
    response: { 200: 'UnblockUsersData' },
    detail: {
      tags: ['Block Users'],
      summary: 'Unblock user(s)',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [DELETE WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Deleting)',
      operationId: 'unblockUserS',
      security: [{ bearerAuth: [] }],
    },
  })
