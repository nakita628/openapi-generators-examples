import { Elysia } from 'elysia'
import {
  OperationSchema,
  SecurityGroupSchema,
  SecurityGroupResourceSchema,
  SecurityGroupRuleSchema,
} from '../../components/schemas'
import { SecurityGroupModel } from './model'

export const securityGroup = new Elysia()
  .model({
    Operation: OperationSchema,
    SecurityGroup: SecurityGroupSchema,
    SecurityGroupResource: SecurityGroupResourceSchema,
    SecurityGroupRule: SecurityGroupRuleSchema,
  })
  .delete('/security-group/:id/rules/:rule-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecurityGroupModel.deleteRuleFromSecurityGroupParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['security-group'],
      summary: 'Delete a Security Group rule',
      operationId: 'delete-rule-from-security-group',
    },
  })
  .get('/security-group', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecurityGroupModel.listSecurityGroupsQuery,
    response: { 200: SecurityGroupModel.listSecurityGroupsResponse200 },
    detail: {
      tags: ['security-group'],
      summary: 'List Security Groups.',
      description:
        'Lists security groups. When visibility is set to public, lists public security groups.\nPublic security groups are objects maintained by Exoscale which contain source addresses for\nrelevant services hosted by Exoscale. They can be used a source in ingress rules and as a destination\nin egress rules.',
      operationId: 'list-security-groups',
    },
  })
  .post('/security-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: SecurityGroupModel.createSecurityGroupBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['security-group'],
      summary: 'Create a Security Group',
      operationId: 'create-security-group',
    },
  })
  .get('/security-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecurityGroupModel.getSecurityGroupParams,
    response: { 200: 'SecurityGroup' },
    detail: {
      tags: ['security-group'],
      summary: 'Retrieve Security Group details',
      operationId: 'get-security-group',
    },
  })
  .delete('/security-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecurityGroupModel.deleteSecurityGroupParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['security-group'],
      summary: 'Delete a Security Group',
      operationId: 'delete-security-group',
    },
  })
  .post('/security-group/:id/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecurityGroupModel.addRuleToSecurityGroupParams,
    body: SecurityGroupModel.addRuleToSecurityGroupBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['security-group'],
      summary: 'Create a Security Group rule',
      operationId: 'add-rule-to-security-group',
    },
  })
