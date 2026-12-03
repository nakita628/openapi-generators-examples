import { Elysia, t } from 'elysia'
import { ActionModifyvpctenancyModel } from './model'

export const actionModifyvpctenancy = new Elysia()
  .get('/#Action=ModifyVpcTenancy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpctenancyModel.GET_ModifyVpcTenancyQuery,
    headers: ActionModifyvpctenancyModel.GET_ModifyVpcTenancyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to <code>default</code> only. You cannot change the instance tenancy attribute to <code>dedicated</code>.</p> <p>After you modify the tenancy of the VPC, any new instances that you launch into the VPC have a tenancy of <code>default</code>, unless you specify otherwise during launch. The tenancy of any existing instances in the VPC is not affected.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ModifyVpcTenancy',
    },
  })
  .post('/#Action=ModifyVpcTenancy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpctenancyModel.POST_ModifyVpcTenancyQuery,
    headers: ActionModifyvpctenancyModel.POST_ModifyVpcTenancyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to <code>default</code> only. You cannot change the instance tenancy attribute to <code>dedicated</code>.</p> <p>After you modify the tenancy of the VPC, any new instances that you launch into the VPC have a tenancy of <code>default</code>, unless you specify otherwise during launch. The tenancy of any existing instances in the VPC is not affected.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ModifyVpcTenancy',
    },
  })
