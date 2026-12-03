import { Elysia } from 'elysia'
import {
  AssignedUserSchema,
  AssignedUserTypeSchema,
  AssignedUsersResponseSchema,
  AssignedUsersSummarySchema,
  BusinessNodeSchema,
  CursorPagingSchema,
  GraphAPIErrorSchema,
  SuccessResponseSchema,
} from '../../components/schemas'
import { AssignedUsersModel } from './model'

export const assignedUsers = new Elysia()
  .model({
    AssignedUser: AssignedUserSchema,
    AssignedUserType: AssignedUserTypeSchema,
    AssignedUsersResponse: AssignedUsersResponseSchema,
    AssignedUsersSummary: AssignedUsersSummarySchema,
    BusinessNode: BusinessNodeSchema,
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
    SuccessResponse: SuccessResponseSchema,
  })
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssignedUsersModel.getAssignedUsersParams,
      query: AssignedUsersModel.getAssignedUsersQuery,
      headers: AssignedUsersModel.getAssignedUsersHeaders,
      response: {
        200: 'AssignedUsersResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['WhatsApp Business Account Users'],
        summary: 'List Assigned Users',
        description:
          'Retrieve a list of users assigned to the WhatsApp Business Account with their permissions\nand user details. This endpoint supports pagination and filtering capabilities.\n\n\n**Use Cases:**\n- Audit user access to WhatsApp Business Account\n- Retrieve user permission assignments for compliance\n- List all users with access for management purposes\n- Monitor user access patterns and assignments\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nUser assignment data can be cached for short periods, but permission changes may occur\nfrequently. Implement appropriate cache invalidation strategies.\n',
        operationId: 'getAssignedUsers',
        security: [{ bearerAuth: [] }],
      },
    },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: AssignedUsersModel.addAssignedUserParams,
      headers: AssignedUsersModel.addAssignedUserHeaders,
      body: AssignedUsersModel.addAssignedUserBody,
      response: {
        200: 'SuccessResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['WhatsApp Business Account Users'],
        summary: 'Add User to WhatsApp Business Account',
        description:
          'Add a user to the WhatsApp Business Account with specified permission tasks.\nThis operation grants the user access to perform specific actions on the account\nbased on the provided permission tasks.\n\n\n**Use Cases:**\n- Grant user access to WhatsApp Business Account management\n- Assign specific permission tasks for granular access control\n- Add new team members to WhatsApp Business Account operations\n- Configure user permissions for different business roles\n\n\n**Permission Tasks:**\nDifferent permission tasks grant access to different WhatsApp Business Account features:\n- MANAGE: General account management permissions\n- DEVELOP: Development and API access permissions\n- MANAGE_TEMPLATES: Message template management\n- MANAGE_PHONE: Phone number management\n- MESSAGING: Send and receive messages\n- FULL_CONTROL: Complete access to all account features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
        operationId: 'addAssignedUser',
        security: [{ bearerAuth: [] }],
      },
    },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: AssignedUsersModel.removeAssignedUserParams,
      headers: AssignedUsersModel.removeAssignedUserHeaders,
      body: AssignedUsersModel.removeAssignedUserBody,
      response: {
        200: 'SuccessResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['WhatsApp Business Account Users'],
        summary: 'Remove User from WhatsApp Business Account',
        description:
          "Remove a user's access from the WhatsApp Business Account. This operation revokes\nall permissions and access rights for the specified user on the account.\n\n\n**Use Cases:**\n- Revoke user access when they leave the organization\n- Remove temporary access grants\n- Clean up user permissions for security compliance\n- Manage user lifecycle and access control\n\n\n**Important Notes:**\n- This operation removes ALL permissions for the user on this WhatsApp Business Account\n- The user will lose access to all account features and data\n- This action cannot be undone - the user must be re-added if access is needed again\n- Webhooks may be triggered to notify of user access changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n",
        operationId: 'removeAssignedUser',
        security: [{ bearerAuth: [] }],
      },
    },
  )
