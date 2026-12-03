import { Hono } from 'hono'
import {
  getTrainingsHandler,
  getTrainingsTrainingIdHandler,
  postTrainingsTrainingIdCancelHandler,
} from '../routes'

export const trainingsHandler = new Hono()
  .get(
    '/trainings',
    getTrainingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trainings/:training_id',
    getTrainingsTrainingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/trainings/:training_id/cancel',
    postTrainingsTrainingIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
