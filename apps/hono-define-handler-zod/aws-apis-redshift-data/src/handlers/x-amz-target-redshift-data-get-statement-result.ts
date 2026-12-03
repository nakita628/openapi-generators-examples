import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataGetStatementResultHandler } from '../routes'

export const xAmzTargetRedshiftDataGetStatementResultHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.GetStatementResult',
  postXAmzTargetRedshiftDataGetStatementResultHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
