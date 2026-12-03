import { Elysia } from 'elysia'
import {
  AllowMemberJoiningRuleSchema,
  AllowMemberJoiningRulePartialSchema,
  AllowMemberJoiningRuleRequestSchema,
  AllowMemberJoiningRuleRequestPartialSchema,
  AllowMemberJoiningRuleUpdateSchema,
  AllowMemberJoiningRuleUpdatePartialSchema,
  DenyMemberJoiningRuleSchema,
  DenyMemberJoiningRulePartialSchema,
  DenyMemberJoiningRuleRequestSchema,
  DenyMemberJoiningRuleRequestPartialSchema,
  DenyMemberJoiningRuleUpdateSchema,
  DenyMemberJoiningRuleUpdatePartialSchema,
  MemberJoiningRuleSchema,
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleUpdateSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { MemberJoiningRulesModel } from './model'

export const memberJoiningRules = new Elysia()
  .model({
    AllowMemberJoiningRule: AllowMemberJoiningRuleSchema,
    AllowMemberJoiningRulePartial: AllowMemberJoiningRulePartialSchema,
    AllowMemberJoiningRuleRequest: AllowMemberJoiningRuleRequestSchema,
    AllowMemberJoiningRuleRequestPartial: AllowMemberJoiningRuleRequestPartialSchema,
    AllowMemberJoiningRuleUpdate: AllowMemberJoiningRuleUpdateSchema,
    AllowMemberJoiningRuleUpdatePartial: AllowMemberJoiningRuleUpdatePartialSchema,
    DenyMemberJoiningRule: DenyMemberJoiningRuleSchema,
    DenyMemberJoiningRulePartial: DenyMemberJoiningRulePartialSchema,
    DenyMemberJoiningRuleRequest: DenyMemberJoiningRuleRequestSchema,
    DenyMemberJoiningRuleRequestPartial: DenyMemberJoiningRuleRequestPartialSchema,
    DenyMemberJoiningRuleUpdate: DenyMemberJoiningRuleUpdateSchema,
    DenyMemberJoiningRuleUpdatePartial: DenyMemberJoiningRuleUpdatePartialSchema,
    MemberJoiningRule: MemberJoiningRuleSchema,
    MemberJoiningRuleRequest: MemberJoiningRuleRequestSchema,
    MemberJoiningRuleUpdate: MemberJoiningRuleUpdateSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/member-joining-rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: MemberJoiningRulesModel.member_joining_rules_listQuery,
    response: {
      200: MemberJoiningRulesModel.member_joining_rules_listResponse200,
      400: MemberJoiningRulesModel.member_joining_rules_listResponse400,
      401: MemberJoiningRulesModel.member_joining_rules_listResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_listResponse403,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Get a list of joining rules',
      operationId: 'member_joining_rules_list',
    },
  })
  .post('/member-joining-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemberJoiningRuleRequest',
    response: {
      201: 'MemberJoiningRule',
      400: MemberJoiningRulesModel.member_joining_rules_createResponse400,
      401: MemberJoiningRulesModel.member_joining_rules_createResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_createResponse403,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Create a member joining rule',
      operationId: 'member_joining_rules_create',
    },
  })
  .get('/member-joining-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MemberJoiningRulesModel.member_joining_rules_readParams,
    response: {
      200: 'MemberJoiningRule',
      401: MemberJoiningRulesModel.member_joining_rules_readResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_readResponse403,
      404: MemberJoiningRulesModel.member_joining_rules_readResponse404,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Get a single rule',
      operationId: 'member_joining_rules_read',
    },
  })
  .put('/member-joining-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MemberJoiningRulesModel.member_joining_rules_updateParams,
    body: 'MemberJoiningRuleUpdate',
    response: {
      200: 'MemberJoiningRule',
      400: MemberJoiningRulesModel.member_joining_rules_updateResponse400,
      401: MemberJoiningRulesModel.member_joining_rules_updateResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_updateResponse403,
      404: MemberJoiningRulesModel.member_joining_rules_updateResponse404,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Update a joining rule',
      operationId: 'member_joining_rules_update',
    },
  })
  .delete('/member-joining-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MemberJoiningRulesModel.member_joining_rules_destroyParams,
    response: {
      200: 'MemberJoiningRule',
      400: MemberJoiningRulesModel.member_joining_rules_destroyResponse400,
      401: MemberJoiningRulesModel.member_joining_rules_destroyResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_destroyResponse403,
      404: MemberJoiningRulesModel.member_joining_rules_destroyResponse404,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Delete a joining rule',
      operationId: 'member_joining_rules_destroy',
    },
  })
  .patch('/member-joining-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MemberJoiningRulesModel.member_joining_rules_partial_updateParams,
    response: {
      200: 'MemberJoiningRule',
      400: MemberJoiningRulesModel.member_joining_rules_partial_updateResponse400,
      401: MemberJoiningRulesModel.member_joining_rules_partial_updateResponse401,
      403: MemberJoiningRulesModel.member_joining_rules_partial_updateResponse403,
      404: MemberJoiningRulesModel.member_joining_rules_partial_updateResponse404,
    },
    detail: {
      tags: ['member-joining-rules'],
      description: 'Partially update a joining rule',
      operationId: 'member_joining_rules_partial_update',
    },
  })
