import { Elysia, t } from 'elysia'
import { ActionAttachclassiclinkvpcModel } from './model'

export const actionAttachclassiclinkvpc = new Elysia()
  .get('/#Action=AttachClassicLinkVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachclassiclinkvpcModel.GET_AttachClassicLinkVpcQuery,
    headers: ActionAttachclassiclinkvpcModel.GET_AttachClassicLinkVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html\">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Links an EC2-Classic instance to a ClassicLink-enabled VPC through one or more of the VPC's security groups. You cannot link an EC2-Classic instance to more than one VPC at a time. You can only link an instance that's in the <code>running</code> state. An instance is automatically unlinked from a VPC when it's stopped - you can link it to the VPC again when you restart it.</p> <p>After you've linked an instance, you cannot change the VPC security groups that are associated with it. To change the security groups, you must first unlink the instance, and then link it again.</p> <p>Linking your instance to a VPC is sometimes referred to as <i>attaching</i> your instance.</p>",
      operationId: 'GET_AttachClassicLinkVpc',
    },
  })
  .post('/#Action=AttachClassicLinkVpc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachclassiclinkvpcModel.POST_AttachClassicLinkVpcQuery,
    headers: ActionAttachclassiclinkvpcModel.POST_AttachClassicLinkVpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html\">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Links an EC2-Classic instance to a ClassicLink-enabled VPC through one or more of the VPC's security groups. You cannot link an EC2-Classic instance to more than one VPC at a time. You can only link an instance that's in the <code>running</code> state. An instance is automatically unlinked from a VPC when it's stopped - you can link it to the VPC again when you restart it.</p> <p>After you've linked an instance, you cannot change the VPC security groups that are associated with it. To change the security groups, you must first unlink the instance, and then link it again.</p> <p>Linking your instance to a VPC is sometimes referred to as <i>attaching</i> your instance.</p>",
      operationId: 'POST_AttachClassicLinkVpc',
    },
  })
