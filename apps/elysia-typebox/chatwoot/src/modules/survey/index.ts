import { Elysia, t } from 'elysia'
import { SurveyModel } from './model'

export const survey = new Elysia().get('/survey/responses/:conversation_uuid', ({ params }) => { throw new Error('Not implemented') }, {
  params: SurveyModel.getCsatSurveyPageParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['CSAT Survey Page'],
    summary: 'Get CSAT survey page',
    description:
      'You can redirect the client to this URL, instead of implementing the CSAT survey component yourself.',
    operationId: 'get-csat-survey-page',
  },
})
