import { Elysia, t } from 'elysia'
import { TeammatesModel } from './model'

export const teammates = new Elysia()
  .get('/teammates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TeammatesModel.GETV3TeammatesQuery,
    headers: TeammatesModel.GETV3TeammatesHeaders,
    response: { 200: TeammatesModel.GETV3TeammatesResponse200 },
    detail: {
      tags: ['Teammates'],
      summary: 'Retrieve all teammates',
      description:
        '**This endpoint allows you to retrieve a list of all current Teammates.**\n\nYou can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.',
      operationId: 'GET_v3-teammates',
      security: [{ Authorization: [] }],
    },
  })
  .post('/teammates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TeammatesModel.POSTV3TeammatesHeaders,
    body: TeammatesModel.POSTV3TeammatesBody,
    response: {
      201: TeammatesModel.POSTV3TeammatesResponse201,
      400: TeammatesModel.POSTV3TeammatesResponse400,
    },
    detail: {
      tags: ['Teammates'],
      summary: 'Invite teammate',
      description:
        "**This endpoint allows you to invite a Teammate to your account via email.**\n\nYou can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.\n\n**Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.",
      operationId: 'POST_v3-teammates',
      security: [{ Authorization: [] }],
    },
  })
  .get('/teammates/pending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TeammatesModel.GETV3TeammatesPendingHeaders,
    response: { 200: TeammatesModel.GETV3TeammatesPendingResponse200 },
    detail: {
      tags: ['Teammates'],
      summary: 'Retrieve all pending teammates',
      description:
        '**This endpoint allows you to retrieve a list of all pending Teammate invitations.**\n\nEach teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.',
      operationId: 'GET_v3-teammates-pending',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/teammates/pending/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeammatesModel.DELETEV3TeammatesPendingTokenParams,
    headers: TeammatesModel.DELETEV3TeammatesPendingTokenHeaders,
    response: { 204: t.Void(), 404: TeammatesModel.DELETEV3TeammatesPendingTokenResponse404 },
    detail: {
      tags: ['Teammates'],
      summary: 'Delete pending teammate',
      description: '**This endpoint allows you to delete a pending teammate invite.**',
      operationId: 'DELETE_v3-teammates-pending-token',
      security: [{ Authorization: [] }],
    },
  })
  .post('/teammates/pending/:token/resend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeammatesModel.POSTV3TeammatesPendingTokenResendParams,
    headers: TeammatesModel.POSTV3TeammatesPendingTokenResendHeaders,
    response: {
      200: TeammatesModel.POSTV3TeammatesPendingTokenResendResponse200,
      404: TeammatesModel.POSTV3TeammatesPendingTokenResendResponse404,
    },
    detail: {
      tags: ['Teammates'],
      summary: 'Resend teammate invite',
      description:
        '**This endpoint allows you to resend a Teammate invitation.**\n\nTeammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.',
      operationId: 'POST_v3-teammates-pending-token-resend',
      security: [{ Authorization: [] }],
    },
  })
  .get('/teammates/:username', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeammatesModel.GETV3TeammatesUsernameParams,
    headers: TeammatesModel.GETV3TeammatesUsernameHeaders,
    response: { 200: TeammatesModel.GETV3TeammatesUsernameResponse200 },
    detail: {
      tags: ['Teammates'],
      summary: 'Retrieve specific teammate',
      description:
        '**This endpoint allows you to retrieve a specific Teammate by username.**\n\nYou can retrieve the username\'s for each of your Teammates using the "Retrieve all Teammates" endpoint.',
      operationId: 'GET_v3-teammates-username',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/teammates/:username', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeammatesModel.DELETEV3TeammatesUsernameParams,
    headers: TeammatesModel.DELETEV3TeammatesUsernameHeaders,
    response: {
      204: TeammatesModel.DELETEV3TeammatesUsernameResponse204,
      404: TeammatesModel.DELETEV3TeammatesUsernameResponse404,
    },
    detail: {
      tags: ['Teammates'],
      summary: 'Delete teammate',
      description:
        '**This endpoint allows you to delete a teammate.**\n\n**Only the parent user or an admin teammate can delete another teammate.**',
      operationId: 'DELETE_v3-teammates-username',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/teammates/:username', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeammatesModel.PATCHV3TeammatesUsernameParams,
    headers: TeammatesModel.PATCHV3TeammatesUsernameHeaders,
    body: TeammatesModel.PATCHV3TeammatesUsernameBody,
    response: {
      200: TeammatesModel.PATCHV3TeammatesUsernameResponse200,
      400: TeammatesModel.PATCHV3TeammatesUsernameResponse400,
      404: TeammatesModel.PATCHV3TeammatesUsernameResponse404,
    },
    detail: {
      tags: ['Teammates'],
      summary: "Update teammate's permissions",
      description:
        '**This endpoint allows you to update a teammate’s permissions.**\n\nTo turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.\n\n**Only the parent user or other admin teammates can update another teammate’s permissions.**\n\n**Admin users can only update permissions.**',
      operationId: 'PATCH_v3-teammates-username',
      security: [{ Authorization: [] }],
    },
  })
