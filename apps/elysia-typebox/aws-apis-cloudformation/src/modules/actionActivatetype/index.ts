import { Elysia, t } from 'elysia'
import { LogGroupNameSchema, RoleArnSchema } from '../../components/schemas'
import { ActionActivatetypeModel } from './model'

export const actionActivatetype = new Elysia()
  .model({ LogGroupName: LogGroupNameSchema, RoleArn: RoleArnSchema })
  .get('/#Action=ActivateType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionActivatetypeModel.GET_ActivateTypeQuery,
    headers: ActionActivatetypeModel.GET_ActivateTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      operationId: 'GET_ActivateType',
    },
  })
  .post('/#Action=ActivateType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionActivatetypeModel.POST_ActivateTypeQuery,
    headers: ActionActivatetypeModel.POST_ActivateTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      operationId: 'POST_ActivateType',
    },
  })
