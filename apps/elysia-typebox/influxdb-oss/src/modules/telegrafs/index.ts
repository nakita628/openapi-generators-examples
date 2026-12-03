import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafSchema,
  TelegrafPluginRequestSchema,
  TelegrafRequestSchema,
  TelegrafsSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { TelegrafsModel } from './model'

export const telegrafs = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    Telegraf: TelegrafSchema,
    TelegrafPluginRequest: TelegrafPluginRequestSchema,
    TelegrafRequest: TelegrafRequestSchema,
    Telegrafs: TelegrafsSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/telegrafs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TelegrafsModel.GetTelegrafsQuery,
    headers: TelegrafsModel.GetTelegrafsHeaders,
    response: { 200: 'Telegrafs', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      operationId: 'GetTelegrafs',
    },
  })
  .post('/telegrafs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TelegrafsModel.PostTelegrafsHeaders,
    body: 'TelegrafPluginRequest',
    response: { 201: 'Telegraf', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Create a Telegraf configuration',
      operationId: 'PostTelegrafs',
    },
  })
  .get('/telegrafs/:telegrafID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.GetTelegrafsIDParams,
    headers: TelegrafsModel.GetTelegrafsIDHeaders,
    response: { 200: 'Telegraf', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Retrieve a Telegraf configuration',
      operationId: 'GetTelegrafsID',
    },
  })
  .put('/telegrafs/:telegrafID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.PutTelegrafsIDParams,
    headers: TelegrafsModel.PutTelegrafsIDHeaders,
    body: 'TelegrafPluginRequest',
    response: { 200: 'Telegraf', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Update a Telegraf configuration',
      operationId: 'PutTelegrafsID',
    },
  })
  .delete('/telegrafs/:telegrafID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.DeleteTelegrafsIDParams,
    headers: TelegrafsModel.DeleteTelegrafsIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Delete a Telegraf configuration',
      operationId: 'DeleteTelegrafsID',
    },
  })
  .get('/telegrafs/:telegrafID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.GetTelegrafsIDLabelsParams,
    headers: TelegrafsModel.GetTelegrafsIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      operationId: 'GetTelegrafsIDLabels',
    },
  })
  .post('/telegrafs/:telegrafID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.PostTelegrafsIDLabelsParams,
    headers: TelegrafsModel.PostTelegrafsIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Add a label to a Telegraf config',
      operationId: 'PostTelegrafsIDLabels',
    },
  })
  .delete('/telegrafs/:telegrafID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.DeleteTelegrafsIDLabelsIDParams,
    headers: TelegrafsModel.DeleteTelegrafsIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Delete a label from a Telegraf config',
      operationId: 'DeleteTelegrafsIDLabelsID',
    },
  })
  .get('/telegrafs/:telegrafID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.GetTelegrafsIDMembersParams,
    headers: TelegrafsModel.GetTelegrafsIDMembersHeaders,
    response: { 200: 'ResourceMembers', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      operationId: 'GetTelegrafsIDMembers',
    },
  })
  .post('/telegrafs/:telegrafID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.PostTelegrafsIDMembersParams,
    headers: TelegrafsModel.PostTelegrafsIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Add a member to a Telegraf config',
      operationId: 'PostTelegrafsIDMembers',
    },
  })
  .delete('/telegrafs/:telegrafID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.DeleteTelegrafsIDMembersIDParams,
    headers: TelegrafsModel.DeleteTelegrafsIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Remove a member from a Telegraf config',
      operationId: 'DeleteTelegrafsIDMembersID',
    },
  })
  .get('/telegrafs/:telegrafID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.GetTelegrafsIDOwnersParams,
    headers: TelegrafsModel.GetTelegrafsIDOwnersHeaders,
    response: { 200: 'ResourceOwners', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      operationId: 'GetTelegrafsIDOwners',
    },
  })
  .post('/telegrafs/:telegrafID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.PostTelegrafsIDOwnersParams,
    headers: TelegrafsModel.PostTelegrafsIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceOwner', default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Add an owner to a Telegraf configuration',
      operationId: 'PostTelegrafsIDOwners',
    },
  })
  .delete('/telegrafs/:telegrafID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TelegrafsModel.DeleteTelegrafsIDOwnersIDParams,
    headers: TelegrafsModel.DeleteTelegrafsIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Telegrafs'],
      summary: 'Remove an owner from a Telegraf config',
      operationId: 'DeleteTelegrafsIDOwnersID',
    },
  })
