import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountFilterTypeSchema,
  AccountListSchema,
  AccountsUrlSchema,
  AutoDeploymentNullableSchema,
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  ManagedExecutionNullableSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitIdListSchema,
  ParameterSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  RegionSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionUpdatestacksetModel } from './model'

export const actionUpdatestackset = new Elysia()
  .model({
    Account: AccountSchema,
    AccountFilterType: AccountFilterTypeSchema,
    AccountList: AccountListSchema,
    AccountsUrl: AccountsUrlSchema,
    AutoDeploymentNullable: AutoDeploymentNullableSchema,
    FailureToleranceCount: FailureToleranceCountSchema,
    FailureTolerancePercentage: FailureTolerancePercentageSchema,
    ManagedExecutionNullable: ManagedExecutionNullableSchema,
    MaxConcurrentCount: MaxConcurrentCountSchema,
    MaxConcurrentPercentage: MaxConcurrentPercentageSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitIdList: OrganizationalUnitIdListSchema,
    Parameter: ParameterSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    Region: RegionSchema,
    RegionConcurrencyType: RegionConcurrencyTypeSchema,
    RegionList: RegionListSchema,
    RetainStacksOnAccountRemovalNullable: RetainStacksOnAccountRemovalNullableSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=UpdateStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatestacksetModel.GET_UpdateStackSetQuery,
    headers: ActionUpdatestacksetModel.GET_UpdateStackSetHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      operationId: 'GET_UpdateStackSet',
    },
  })
  .post('/#Action=UpdateStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatestacksetModel.POST_UpdateStackSetQuery,
    headers: ActionUpdatestacksetModel.POST_UpdateStackSetHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      operationId: 'POST_UpdateStackSet',
    },
  })
