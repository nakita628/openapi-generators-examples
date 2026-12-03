import { Elysia, t } from 'elysia'
import { ActionModifyvpcendpointservicepermissionsModel } from './model'

export const actionModifyvpcendpointservicepermissions = new Elysia()
  .get('/#Action=ModifyVpcEndpointServicePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointservicepermissionsModel.GET_ModifyVpcEndpointServicePermissionsQuery,
    headers:
      ActionModifyvpcendpointservicepermissionsModel.GET_ModifyVpcEndpointServicePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service.</p> <p>If you grant permissions to all principals, the service is public. Any users who know the name of a public service can send a request to attach an endpoint. If the service does not require manual approval, attachments are automatically approved.</p>',
      operationId: 'GET_ModifyVpcEndpointServicePermissions',
    },
  })
  .post('/#Action=ModifyVpcEndpointServicePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointservicepermissionsModel.POST_ModifyVpcEndpointServicePermissionsQuery,
    headers:
      ActionModifyvpcendpointservicepermissionsModel.POST_ModifyVpcEndpointServicePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service.</p> <p>If you grant permissions to all principals, the service is public. Any users who know the name of a public service can send a request to attach an endpoint. If the service does not require manual approval, attachments are automatically approved.</p>',
      operationId: 'POST_ModifyVpcEndpointServicePermissions',
    },
  })
