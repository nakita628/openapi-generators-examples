import { Elysia, t } from 'elysia'
import { ActionGetlaunchtemplatedataModel } from './model'

export const actionGetlaunchtemplatedata = new Elysia()
  .get('/#Action=GetLaunchTemplateData', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetlaunchtemplatedataModel.GET_GetLaunchTemplateDataQuery,
    headers: ActionGetlaunchtemplatedataModel.GET_GetLaunchTemplateDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the configuration data of the specified instance. You can use this data to create a launch template. </p> <p>This action calls on other describe actions to get instance information. Depending on your instance configuration, you may need to allow the following actions in your IAM policy: <code>DescribeSpotInstanceRequests</code>, <code>DescribeInstanceCreditSpecifications</code>, <code>DescribeVolumes</code>, <code>DescribeInstanceAttribute</code>, and <code>DescribeElasticGpus</code>. Or, you can allow <code>describe*</code> depending on your instance requirements.</p>',
      operationId: 'GET_GetLaunchTemplateData',
    },
  })
  .post('/#Action=GetLaunchTemplateData', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetlaunchtemplatedataModel.POST_GetLaunchTemplateDataQuery,
    headers: ActionGetlaunchtemplatedataModel.POST_GetLaunchTemplateDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the configuration data of the specified instance. You can use this data to create a launch template. </p> <p>This action calls on other describe actions to get instance information. Depending on your instance configuration, you may need to allow the following actions in your IAM policy: <code>DescribeSpotInstanceRequests</code>, <code>DescribeInstanceCreditSpecifications</code>, <code>DescribeVolumes</code>, <code>DescribeInstanceAttribute</code>, and <code>DescribeElasticGpus</code>. Or, you can allow <code>describe*</code> depending on your instance requirements.</p>',
      operationId: 'POST_GetLaunchTemplateData',
    },
  })
