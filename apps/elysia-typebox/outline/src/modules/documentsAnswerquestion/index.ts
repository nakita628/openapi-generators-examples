import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PolicySchema,
  SearchResultSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsAnswerquestionModel } from './model'

export const documentsAnswerquestion = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    SearchResult: SearchResultSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.answerQuestion', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsAnswerquestionModel.documentsAnswerQuestionBody,
    response: {
      200: DocumentsAnswerquestionModel.documentsAnswerQuestionResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsAnswerquestionModel.documentsAnswerQuestionResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Query documents with natural language',
      description:
        'This method allows asking direct questions of your documents – where possible an answer will be provided. Search results will be restricted to those accessible by the current access token. Note that "AI answers" must be enabled for the workspace.',
      operationId: 'documentsAnswerQuestion',
    },
  })
