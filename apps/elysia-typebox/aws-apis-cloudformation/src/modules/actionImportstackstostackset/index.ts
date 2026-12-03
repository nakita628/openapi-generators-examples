import { Elysia, t } from 'elysia'
import {
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  RegionSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
} from '../../components/schemas'
import { ActionImportstackstostacksetModel } from './model'

export const actionImportstackstostackset = new Elysia()
  .model({
    FailureToleranceCount: FailureToleranceCountSchema,
    FailureTolerancePercentage: FailureTolerancePercentageSchema,
    MaxConcurrentCount: MaxConcurrentCountSchema,
    MaxConcurrentPercentage: MaxConcurrentPercentageSchema,
    Region: RegionSchema,
    RegionConcurrencyType: RegionConcurrencyTypeSchema,
    RegionList: RegionListSchema,
  })
  .get('/#Action=ImportStacksToStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportstackstostacksetModel.GET_ImportStacksToStackSetQuery,
    headers: ActionImportstackstostacksetModel.GET_ImportStacksToStackSetHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      operationId: 'GET_ImportStacksToStackSet',
    },
  })
  .post('/#Action=ImportStacksToStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportstackstostacksetModel.POST_ImportStacksToStackSetQuery,
    headers: ActionImportstackstostacksetModel.POST_ImportStacksToStackSetHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      operationId: 'POST_ImportStacksToStackSet',
    },
  })
