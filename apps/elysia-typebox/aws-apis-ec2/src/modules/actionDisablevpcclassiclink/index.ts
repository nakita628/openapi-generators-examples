import { Elysia, t } from 'elysia'
import { ActionDisablevpcclassiclinkModel } from './model'

export const actionDisablevpcclassiclink = new Elysia()
  .get('/#Action=DisableVpcClassicLink', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevpcclassiclinkModel.GET_DisableVpcClassicLinkQuery,
    headers: ActionDisablevpcclassiclinkModel.GET_DisableVpcClassicLinkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables ClassicLink for a VPC. You cannot disable ClassicLink for a VPC that has EC2-Classic instances linked to it.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_DisableVpcClassicLink',
    },
  })
  .post('/#Action=DisableVpcClassicLink', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevpcclassiclinkModel.POST_DisableVpcClassicLinkQuery,
    headers: ActionDisablevpcclassiclinkModel.POST_DisableVpcClassicLinkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables ClassicLink for a VPC. You cannot disable ClassicLink for a VPC that has EC2-Classic instances linked to it.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_DisableVpcClassicLink',
    },
  })
