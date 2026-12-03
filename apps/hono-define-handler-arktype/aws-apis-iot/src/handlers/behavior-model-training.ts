import { Hono } from 'hono'
import { getBehaviorModelTrainingSummariesHandler } from '../routes'

export const behaviorModelTrainingHandler = new Hono().get(
  '/behavior-model-training/summaries',
  getBehaviorModelTrainingSummariesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
