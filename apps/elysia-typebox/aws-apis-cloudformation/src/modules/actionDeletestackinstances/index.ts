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
  RegionSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
} from '../../components/schemas'
import { ActionDeletestackinstancesModel } from './model'

export const actionDeletestackinstances = new Elysia()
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
    Region: RegionSchema,
    RegionConcurrencyType: RegionConcurrencyTypeSchema,
    RegionList: RegionListSchema,
  })
  .get('/#Action=DeleteStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestackinstancesModel.GET_DeleteStackInstancesQuery,
    headers: ActionDeletestackinstancesModel.GET_DeleteStackInstancesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      operationId: 'GET_DeleteStackInstances',
    },
  })
  .post('/#Action=DeleteStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestackinstancesModel.POST_DeleteStackInstancesQuery,
    headers: ActionDeletestackinstancesModel.POST_DeleteStackInstancesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      operationId: 'POST_DeleteStackInstances',
    },
  })
