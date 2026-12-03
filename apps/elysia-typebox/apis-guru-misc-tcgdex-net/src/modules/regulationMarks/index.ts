import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { RegulationMarksModel } from './model'

export const regulationMarks = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/regulation-marks', () => { throw new Error('Not implemented') }, {
    response: { 200: RegulationMarksModel.getRegulationMarksResponse200 },
    detail: { tags: ['filters'], operationId: 'getRegulationMarks' },
  })
  .get('/regulation-marks/:regulation-mark', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegulationMarksModel.getRegulationMarksByRegulationMarkParams,
    response: {
      200: RegulationMarksModel.getRegulationMarksByRegulationMarkResponse200,
      404: t.Void(),
    },
    detail: { tags: ['filters'], operationId: 'getRegulationMarksByRegulationMark' },
  })
