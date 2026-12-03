import { Elysia } from 'elysia'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../../components/schemas'
import { AsmModel } from './model'

export const asm = new Elysia()
  .model({
    SuppressionGroupRequestBase: SuppressionGroupRequestBaseSchema,
    SuppressionGroup: SuppressionGroupSchema,
    SuppressionsRequest: SuppressionsRequestSchema,
  })
  .get('/asm/groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AsmModel.GETAsmGroupsQuery,
    headers: AsmModel.GETAsmGroupsHeaders,
    response: { 200: AsmModel.GETAsmGroupsResponse200 },
    detail: {
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Retrieve all suppression groups associated with the user.',
      description:
        '**This endpoint allows you to retrieve a list of all suppression groups created by this user.**\n\nThis endpoint can also return information for multiple group IDs that you include in your request. To add a group ID to your request, simply append `?id=123456&id=123456`, with the appropriate group IDs.',
      operationId: 'GET_asm-groups',
      security: [{ Authorization: [] }],
    },
  })
  .post('/asm/groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AsmModel.POSTAsmGroupsHeaders,
    body: 'SuppressionGroupRequestBase',
    response: { 201: AsmModel.POSTAsmGroupsResponse201 },
    detail: {
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Create a new suppression group',
      description:
        '**This endpoint allows you to create a new suppression group.**\n\nTo add an email address to the suppression group, [create a Suppression](https://sendgrid.api-docs.io/v3.0/suppressions-suppressions/add-suppressions-to-a-suppression-group).',
      operationId: 'POST_asm-groups',
      security: [{ Authorization: [] }],
    },
  })
  .get('/asm/groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.GETAsmGroupsGroupIdParams,
    headers: AsmModel.GETAsmGroupsGroupIdHeaders,
    response: { 200: AsmModel.GETAsmGroupsGroupIdResponse200 },
    detail: {
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Get information on a single suppression group.',
      description: '**This endpoint allows you to retrieve a single suppression group.**',
      operationId: 'GET_asm-groups-group_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/asm/groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.DELETEAsmGroupsGroupIdParams,
    headers: AsmModel.DELETEAsmGroupsGroupIdHeaders,
    response: { 204: AsmModel.DELETEAsmGroupsGroupIdResponse204 },
    detail: {
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Delete a Suppression Group',
      description:
        '**This endpoint allows you to delete a suppression group.**\n\nIf a recipient uses the "one-click unsubscribe" option on an email associated with a deleted group, that recipient will be added to the global suppression list.\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-groups-group_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/asm/groups/:group_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AsmModel.PATCHAsmGroupsGroupIdParams,
    headers: AsmModel.PATCHAsmGroupsGroupIdHeaders,
    body: AsmModel.PATCHAsmGroupsGroupIdBody,
    response: { 201: 'SuppressionGroup' },
    detail: {
      tags: ['Suppressions - Unsubscribe Groups'],
      summary: 'Update a suppression group.',
      description: '**This endpoint allows you to update or change a suppression group.**',
      operationId: 'PATCH_asm-groups-group_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/asm/groups/:group_id/suppressions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.GETAsmGroupsGroupIdSuppressionsParams,
    headers: AsmModel.GETAsmGroupsGroupIdSuppressionsHeaders,
    response: { 200: AsmModel.GETAsmGroupsGroupIdSuppressionsResponse200 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppressions for a suppression group',
      description:
        '**This endpoint allows you to retrieve all suppressed email addresses belonging to the given group.**',
      operationId: 'GET_asm-groups-group_id-suppressions',
      security: [{ Authorization: [] }],
    },
  })
  .post('/asm/groups/:group_id/suppressions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AsmModel.POSTAsmGroupsGroupIdSuppressionsParams,
    headers: AsmModel.POSTAsmGroupsGroupIdSuppressionsHeaders,
    body: 'SuppressionsRequest',
    response: { 201: AsmModel.POSTAsmGroupsGroupIdSuppressionsResponse201 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Add suppressions to a suppression group',
      description:
        '**This endpoint allows you to add email addresses to an unsubscribe group.**\n\nIf you attempt to add suppressions to a group that has been deleted or does not exist, the suppressions will be added to the global suppressions list.',
      operationId: 'POST_asm-groups-group_id-suppressions',
      security: [{ Authorization: [] }],
    },
  })
  .post('/asm/groups/:group_id/suppressions/search', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AsmModel.POSTAsmGroupsGroupIdSuppressionsSearchParams,
    headers: AsmModel.POSTAsmGroupsGroupIdSuppressionsSearchHeaders,
    body: 'SuppressionsRequest',
    response: { 200: AsmModel.POSTAsmGroupsGroupIdSuppressionsSearchResponse200 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Search for suppressions within a group',
      description:
        '**This endpoint allows you to search a suppression group for multiple suppressions.**\n\nWhen given a list of email addresses and a group ID, this endpoint will only return the email addresses that have been unsubscribed from the given group.',
      operationId: 'POST_asm-groups-group_id-suppressions-search',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/asm/groups/:group_id/suppressions/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.DELETEAsmGroupsGroupIdSuppressionsEmailParams,
    headers: AsmModel.DELETEAsmGroupsGroupIdSuppressionsEmailHeaders,
    response: { 204: AsmModel.DELETEAsmGroupsGroupIdSuppressionsEmailResponse204 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Delete a suppression from a suppression group',
      description:
        '**This endpoint allows you to remove a suppressed email address from the given suppression group.**\n\nRemoving an address will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-groups-group_id-suppressions-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/asm/suppressions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AsmModel.GETAsmSuppressionsHeaders,
    response: { 200: AsmModel.GETAsmSuppressionsResponse200 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppressions',
      description: '**This endpoint allows you to retrieve a list of all suppressions.**',
      operationId: 'GET_asm-suppressions',
      security: [{ Authorization: [] }],
    },
  })
  .post('/asm/suppressions/global', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AsmModel.POSTAsmSuppressionsGlobalHeaders,
    body: 'SuppressionsRequest',
    response: { 201: AsmModel.POSTAsmSuppressionsGlobalResponse201 },
    detail: {
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Add recipient addresses to the global suppression group.',
      description:
        '**This endpoint allows you to add one or more email addresses to the global suppressions group.**',
      operationId: 'POST_asm-suppressions-global',
      security: [{ Authorization: [] }],
    },
  })
  .get('/asm/suppressions/global/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.GETAsmSuppressionsGlobalEmailParams,
    headers: AsmModel.GETAsmSuppressionsGlobalEmailHeaders,
    response: { 200: AsmModel.GETAsmSuppressionsGlobalEmailResponse200 },
    detail: {
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Retrieve a Global Suppression',
      description:
        '**This endpoint allows you to retrieve a global suppression. You can also use this endpoint to confirm if an email address is already globally suppresed.**\n\nIf the email address you include in the URL path parameter `{email}` is already globally suppressed, the response will include that email address. If the address you enter for `{email}` is not globally suppressed, an empty JSON object `{}` will be returned.',
      operationId: 'GET_asm-suppressions-global-email',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/asm/suppressions/global/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.DELETEAsmSuppressionsGlobalEmailParams,
    headers: AsmModel.DELETEAsmSuppressionsGlobalEmailHeaders,
    response: { 204: AsmModel.DELETEAsmSuppressionsGlobalEmailResponse204 },
    detail: {
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Delete a Global Suppression',
      description:
        '**This endpoint allows you to remove an email address from the global suppressions group.**\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-suppressions-global-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/asm/suppressions/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AsmModel.GETAsmSuppressionsEmailParams,
    headers: AsmModel.GETAsmSuppressionsEmailHeaders,
    response: { 200: AsmModel.GETAsmSuppressionsEmailResponse200 },
    detail: {
      tags: ['Suppressions - Suppressions'],
      summary: 'Retrieve all suppression groups for an email address',
      description:
        '**This endpoint returns a list of all groups from which the given email address has been unsubscribed.**',
      operationId: 'GET_asm-suppressions-email',
      security: [{ Authorization: [] }],
    },
  })
