import { Elysia } from 'elysia'
import { SurveySchema } from '../../components/schemas'
import { SurveysModel } from './model'

export const surveys = new Elysia()
  .model({ Survey: SurveySchema })
  .get('/surveys', () => { throw new Error('Not implemented') }, {
    response: { 200: SurveysModel.surveys_listResponse200 },
    detail: {
      tags: ['surveys'],
      description: 'returns a list of active surveys',
      operationId: 'surveys_list',
    },
  })
