import { Elysia, t } from 'elysia'
import { ActionDetachclassiclinkvpcModel } from './model'

export const actionDetachclassiclinkvpc = new Elysia()
  .get('/#Action=DetachClassicLinkVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachclassiclinkvpcModel.GET_DetachClassicLinkVpcQuery,
    headers: ActionDetachclassiclinkvpcModel.GET_DetachClassicLinkVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Unlinks (detaches) a linked EC2-Classic instance from a VPC. After the instance has been unlinked, the VPC security groups are no longer associated with it. An instance is automatically unlinked from a VPC when it\'s stopped.</p>',
      operationId: 'GET_DetachClassicLinkVpc',
    },
  })
  .post('/#Action=DetachClassicLinkVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachclassiclinkvpcModel.POST_DetachClassicLinkVpcQuery,
    headers: ActionDetachclassiclinkvpcModel.POST_DetachClassicLinkVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Unlinks (detaches) a linked EC2-Classic instance from a VPC. After the instance has been unlinked, the VPC security groups are no longer associated with it. An instance is automatically unlinked from a VPC when it\'s stopped.</p>',
      operationId: 'POST_DetachClassicLinkVpc',
    },
  })
