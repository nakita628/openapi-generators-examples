import { Hono } from 'hono'
import { deleteV2LoggingLevelTargetTypeTargetNameHandler } from '../routes'

export const v2LoggingLevelTargetTypeTargetNameHandler = new Hono().delete(
  '/v2LoggingLevel#targetType&targetName',
  deleteV2LoggingLevelTargetTypeTargetNameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
