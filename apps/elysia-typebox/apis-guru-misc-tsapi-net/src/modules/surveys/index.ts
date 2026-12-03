import { Elysia } from 'elysia'
import {
  AltLabelSchema,
  AltLabelModeSchema,
  DataItemSchema,
  HierarchicalInterviewSchema,
  HierarchySchema,
  InterviewSchema,
  LabelSchema,
  LanguageSchema,
  LevelSchema,
  ParentDetailsSchema,
  ParentRefSchema,
  ParentTypeSchema,
  SurveyDetailSchema,
  SurveyMetadataSchema,
  SurveyMetadataBaseSchema,
  UseTypeSchema,
  ValueSchema,
  ValueRangeSchema,
  VariableSchema,
  VariableTypeSchema,
  VariableValuesSchema,
} from '../../components/schemas'
import { SurveysModel } from './model'

export const surveys = new Elysia()
  .model({
    AltLabel: AltLabelSchema,
    AltLabelMode: AltLabelModeSchema,
    DataItem: DataItemSchema,
    HierarchicalInterview: HierarchicalInterviewSchema,
    Hierarchy: HierarchySchema,
    Interview: InterviewSchema,
    Label: LabelSchema,
    Language: LanguageSchema,
    Level: LevelSchema,
    ParentDetails: ParentDetailsSchema,
    ParentRef: ParentRefSchema,
    ParentType: ParentTypeSchema,
    SurveyDetail: SurveyDetailSchema,
    SurveyMetadata: SurveyMetadataSchema,
    SurveyMetadataBase: SurveyMetadataBaseSchema,
    UseType: UseTypeSchema,
    Value: ValueSchema,
    ValueRange: ValueRangeSchema,
    Variable: VariableSchema,
    VariableType: VariableTypeSchema,
    VariableValues: VariableValuesSchema,
  })
  .get('/Surveys', () => { throw new Error('Not implemented') }, {
    response: { 200: SurveysModel.getSurveysResponse200 },
    detail: {
      tags: ['Surveys'],
      summary: 'Returns a list of available Surveys',
      operationId: 'getSurveys',
    },
  })
  .get('/Surveys/:surveyId/Interviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SurveysModel.getSurveysBySurveyIdInterviewsParams,
    query: SurveysModel.getSurveysBySurveyIdInterviewsQuery,
    response: { 200: SurveysModel.getSurveysBySurveyIdInterviewsResponse200 },
    detail: {
      tags: ['Surveys'],
      summary: 'Fetches some interview records for a specific survey',
      operationId: 'getSurveysBySurveyIdInterviews',
    },
  })
  .get('/Surveys/:surveyId/Metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: SurveysModel.getSurveysBySurveyIdMetadataParams,
    response: { 200: 'SurveyMetadata' },
    detail: {
      tags: ['Surveys'],
      summary: 'Fetches the metadata for a specific survey',
      operationId: 'getSurveysBySurveyIdMetadata',
    },
  })
