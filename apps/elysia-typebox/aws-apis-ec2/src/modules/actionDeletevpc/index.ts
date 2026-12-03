import { Elysia, t } from 'elysia'
import { ActionDeletevpcModel } from './model'

export const actionDeletevpc = new Elysia()
  .get('/#Action=DeleteVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcModel.GET_DeleteVpcQuery,
    headers: ActionDeletevpcModel.GET_DeleteVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on.',
      operationId: 'GET_DeleteVpc',
    },
  })
  .post('/#Action=DeleteVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcModel.POST_DeleteVpcQuery,
    headers: ActionDeletevpcModel.POST_DeleteVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on.',
      operationId: 'POST_DeleteVpc',
    },
  })
