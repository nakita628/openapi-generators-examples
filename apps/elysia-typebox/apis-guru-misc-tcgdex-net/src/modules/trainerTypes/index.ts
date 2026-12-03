import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { TrainerTypesModel } from './model'

export const trainerTypes = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/trainer-types', () => { throw new Error('Not implemented') }, {
    response: { 200: TrainerTypesModel.getTrainerTypesResponse200 },
    detail: { tags: ['filters'], operationId: 'getTrainerTypes' },
  })
  .get('/trainer-types/:trainer-type', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrainerTypesModel.getTrainerTypesByTrainerTypeParams,
    response: { 200: TrainerTypesModel.getTrainerTypesByTrainerTypeResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getTrainerTypesByTrainerType' },
  })
