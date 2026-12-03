import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountFilterTypeSchema,
  AccountListSchema,
  AccountsUrlSchema,
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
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
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionCreatestackinstancesModel } from './model'

export const actionCreatestackinstances = new Elysia()
  .model({
    Account: AccountSchema,
    AccountFilterType: AccountFilterTypeSchema,
    AccountList: AccountListSchema,
    AccountsUrl: AccountsUrlSchema,
    FailureToleranceCount: FailureToleranceCountSchema,
    FailureTolerancePercentage: FailureTolerancePercentageSchema,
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
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=CreateStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestackinstancesModel.GET_CreateStackInstancesQuery,
    headers: ActionCreatestackinstancesModel.GET_CreateStackInstancesHeaders,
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
        'Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.',
      operationId: 'GET_CreateStackInstances',
    },
  })
  .post('/#Action=CreateStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestackinstancesModel.POST_CreateStackInstancesQuery,
    headers: ActionCreatestackinstancesModel.POST_CreateStackInstancesHeaders,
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
        'Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.',
      operationId: 'POST_CreateStackInstances',
    },
  })
