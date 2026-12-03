import { Elysia, t } from 'elysia'
import {
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
  ErrorSchema,
  MemberSchema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    AccountAddMemberSetup: AccountAddMemberSetupSchema,
    AccountUpdateMemberSetup: AccountUpdateMemberSetupSchema,
    Error: ErrorSchema,
    Member: MemberSchema,
  })
  .get('/:account_slug/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.listMembersForAccountParams,
    response: { 200: MembersModel.listMembersForAccountResponse200, default: 'Error' },
    detail: {
      tags: ['member'],
      summary: "List a team's members",
      operationId: 'listMembersForAccount',
    },
  })
  .post('/:account_slug/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMemberToAccountParams,
    body: 'AccountAddMemberSetup',
    response: { 200: MembersModel.addMemberToAccountResponse200, default: 'Error' },
    detail: {
      tags: ['member'],
      summary: 'Add a member to a team',
      operationId: 'addMemberToAccount',
    },
  })
  .get('/:account_slug/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getAccountMemberParams,
    response: { 200: 'Member', default: 'Error' },
    detail: { tags: ['member'], summary: 'Get a team member', operationId: 'getAccountMember' },
  })
  .put('/:account_slug/members/:member_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateAccountMemberParams,
    body: 'AccountUpdateMemberSetup',
    response: { 200: 'Member', default: 'Error' },
    detail: {
      tags: ['member'],
      summary: 'Update a team member',
      operationId: 'updateAccountMember',
    },
  })
  .delete('/:account_slug/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.removeAccountMemberParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['member'],
      summary: 'Remove a team member',
      operationId: 'removeAccountMember',
    },
  })
