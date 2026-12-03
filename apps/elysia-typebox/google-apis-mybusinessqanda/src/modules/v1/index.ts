import { Elysia } from 'elysia'
import {
  AnswerSchema,
  AuthorSchema,
  EmptySchema,
  ListAnswersResponseSchema,
  ListQuestionsResponseSchema,
  QuestionSchema,
  UpsertAnswerRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Answer: AnswerSchema,
    Author: AuthorSchema,
    Empty: EmptySchema,
    ListAnswersResponse: ListAnswersResponseSchema,
    ListQuestionsResponse: ListQuestionsResponseSchema,
    Question: QuestionSchema,
    UpsertAnswerRequest: UpsertAnswerRequestSchema,
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsDeleteParams,
    query: V1Model.mybusinessqandaLocationsQuestionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['locations'],
      description: 'Deletes a specific question written by the current user.',
      operationId: 'mybusinessqanda.locations.questions.delete',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsPatchParams,
    query: V1Model.mybusinessqandaLocationsQuestionsPatchQuery,
    body: 'Question',
    response: { 200: 'Question' },
    detail: {
      tags: ['locations'],
      description: 'Updates a specific question written by the current user.',
      operationId: 'mybusinessqanda.locations.questions.patch',
    },
  })
  .delete('/v1/:parent/answers:delete', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsAnswersDeleteParams,
    query: V1Model.mybusinessqandaLocationsQuestionsAnswersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['locations'],
      description: 'Deletes the answer written by the current user to a question.',
      operationId: 'mybusinessqanda.locations.questions.answers.delete',
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsListParams,
    query: V1Model.mybusinessqandaLocationsQuestionsListQuery,
    response: { 200: 'ListQuestionsResponse' },
    detail: {
      tags: ['locations'],
      description:
        'Returns the paginated list of questions and some of its answers for a specified location. This operation is only valid if the specified location is verified.',
      operationId: 'mybusinessqanda.locations.questions.list',
    },
  })
  .post('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsCreateParams,
    query: V1Model.mybusinessqandaLocationsQuestionsCreateQuery,
    body: 'Question',
    response: { 200: 'Question' },
    detail: {
      tags: ['locations'],
      description: 'Adds a question for the specified location.',
      operationId: 'mybusinessqanda.locations.questions.create',
    },
  })
  .get('/v1/:parent/answers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsAnswersListParams,
    query: V1Model.mybusinessqandaLocationsQuestionsAnswersListQuery,
    response: { 200: 'ListAnswersResponse' },
    detail: {
      tags: ['locations'],
      description: 'Returns the paginated list of answers for a specified question.',
      operationId: 'mybusinessqanda.locations.questions.answers.list',
    },
  })
  .post('/v1/:parent/answers:upsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessqandaLocationsQuestionsAnswersUpsertParams,
    query: V1Model.mybusinessqandaLocationsQuestionsAnswersUpsertQuery,
    body: 'UpsertAnswerRequest',
    response: { 200: 'Answer' },
    detail: {
      tags: ['locations'],
      description:
        'Creates an answer or updates the existing answer written by the user for the specified question. A user can only create one answer per question.',
      operationId: 'mybusinessqanda.locations.questions.answers.upsert',
    },
  })
