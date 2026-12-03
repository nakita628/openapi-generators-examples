import { Elysia, t } from 'elysia'
import { QuestionsModel } from './model'

export const questions = new Elysia()
  .get('/questions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'List All Questions', operationId: 'List All Questions' },
  })
  .post('/questions', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuestionsModel.CreateANewQuestionBody,
    response: { 201: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a New Question',
      description:
        'You may create your own question using this action. It takes a JSON\nobject containing a question and a collection of answers in the\nform of choices.',
      operationId: 'Create a New Question',
    },
  })
