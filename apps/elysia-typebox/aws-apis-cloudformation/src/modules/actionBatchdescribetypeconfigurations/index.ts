import { Elysia, t } from 'elysia'
import {
  ThirdPartyTypeSchema,
  TypeArnSchema,
  TypeConfigurationAliasSchema,
  TypeConfigurationArnSchema,
  TypeConfigurationIdentifierSchema,
  TypeNameSchema,
} from '../../components/schemas'
import { ActionBatchdescribetypeconfigurationsModel } from './model'

export const actionBatchdescribetypeconfigurations = new Elysia()
  .model({
    ThirdPartyType: ThirdPartyTypeSchema,
    TypeArn: TypeArnSchema,
    TypeConfigurationAlias: TypeConfigurationAliasSchema,
    TypeConfigurationArn: TypeConfigurationArnSchema,
    TypeConfigurationIdentifier: TypeConfigurationIdentifierSchema,
    TypeName: TypeNameSchema,
  })
  .get('/#Action=BatchDescribeTypeConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdescribetypeconfigurationsModel.GET_BatchDescribeTypeConfigurationsQuery,
    headers: ActionBatchdescribetypeconfigurationsModel.GET_BatchDescribeTypeConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      operationId: 'GET_BatchDescribeTypeConfigurations',
    },
  })
  .post('/#Action=BatchDescribeTypeConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdescribetypeconfigurationsModel.POST_BatchDescribeTypeConfigurationsQuery,
    headers: ActionBatchdescribetypeconfigurationsModel.POST_BatchDescribeTypeConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      operationId: 'POST_BatchDescribeTypeConfigurations',
    },
  })
