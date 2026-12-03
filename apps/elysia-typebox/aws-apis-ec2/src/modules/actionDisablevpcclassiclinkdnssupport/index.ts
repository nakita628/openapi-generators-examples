import { Elysia, t } from 'elysia'
import { ActionDisablevpcclassiclinkdnssupportModel } from './model'

export const actionDisablevpcclassiclinkdnssupport = new Elysia()
  .get('/#Action=DisableVpcClassicLinkDnsSupport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevpcclassiclinkdnssupportModel.GET_DisableVpcClassicLinkDnsSupportQuery,
    headers: ActionDisablevpcclassiclinkdnssupportModel.GET_DisableVpcClassicLinkDnsSupportHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables ClassicLink DNS support for a VPC. If disabled, DNS hostnames resolve to public IP addresses when addressed between a linked EC2-Classic instance and instances in the VPC to which it\'s linked. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You must specify a VPC ID in the request.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_DisableVpcClassicLinkDnsSupport',
    },
  })
  .post('/#Action=DisableVpcClassicLinkDnsSupport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevpcclassiclinkdnssupportModel.POST_DisableVpcClassicLinkDnsSupportQuery,
    headers: ActionDisablevpcclassiclinkdnssupportModel.POST_DisableVpcClassicLinkDnsSupportHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables ClassicLink DNS support for a VPC. If disabled, DNS hostnames resolve to public IP addresses when addressed between a linked EC2-Classic instance and instances in the VPC to which it\'s linked. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-classiclink.html">ClassicLink</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You must specify a VPC ID in the request.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_DisableVpcClassicLinkDnsSupport',
    },
  })
