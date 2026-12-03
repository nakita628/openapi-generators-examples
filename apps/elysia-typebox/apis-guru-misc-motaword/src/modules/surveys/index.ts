import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  SimpleModelSchema,
  SurveyAnswerSchema,
  SurveyAnswersSchema,
  SurveyQuestionSchema,
  SurveyQuestionsSchema,
} from '../../components/schemas'
import { SurveysModel } from './model'

export const surveys = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    SimpleModel: SimpleModelSchema,
    SurveyAnswer: SurveyAnswerSchema,
    SurveyAnswers: SurveyAnswersSchema,
    SurveyQuestion: SurveyQuestionSchema,
    SurveyQuestions: SurveyQuestionsSchema,
  })
  .get('/surveys/:scope/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SurveysModel.getQuestionsParams,
    query: SurveysModel.getQuestionsQuery,
    response: { 200: 'SurveyQuestions', 404: 'Error' },
    detail: {
      tags: ['Surveys'],
      summary: 'Get survey questions in given scope and type',
      description: 'Get survey questions in given scope and type',
      operationId: 'getQuestions',
    },
  })
  .post('/surveys/:scope/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SurveysModel.submitAnswersParams,
    body: 'SurveyAnswers',
    response: { 200: 'OperationStatus', 500: 'Error' },
    detail: {
      tags: ['Surveys'],
      summary: 'Post survey answers for scope and type',
      description: 'Post survey answers for scope and type',
      operationId: 'submitAnswers',
    },
  })
