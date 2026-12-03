import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { StagesModel } from './model'

export const stages = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/stages', () => { throw new Error('Not implemented') }, {
    response: { 200: StagesModel.getStagesResponse200 },
    detail: { tags: ['filters'], operationId: 'getStages' },
  })
  .get('/stages/:stage', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.getStagesByStageParams,
    response: { 200: StagesModel.getStagesByStageResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getStagesByStage' },
  })
