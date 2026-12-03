import { Hono } from 'hono'
import {
  postFindingAggregatorCreateHandler,
  deleteFindingAggregatorDeleteFindingAggregatorArnHandler,
  getFindingAggregatorGetFindingAggregatorArnHandler,
  getFindingAggregatorListHandler,
  patchFindingAggregatorUpdateHandler,
} from '../routes'

export const findingAggregatorHandler = new Hono()
  .post(
    '/findingAggregator/create',
    postFindingAggregatorCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/findingAggregator/delete/:FindingAggregatorArn',
    deleteFindingAggregatorDeleteFindingAggregatorArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/findingAggregator/get/:FindingAggregatorArn',
    getFindingAggregatorGetFindingAggregatorArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/findingAggregator/list',
    getFindingAggregatorListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/findingAggregator/update',
    patchFindingAggregatorUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
