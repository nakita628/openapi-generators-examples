import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  SystemOneChoiceAnswerSchema,
  SystemOneChoiceQuestionSchema,
  SystemOneConfidenceSchema,
  SystemOneContentSchema,
  SystemOneNoulAnswerSchema,
  SystemOneNoulQuestionSchema,
  SystemOneProbabilitiesSchema,
  SystemOneRequestSchema,
  SystemOneResponseSchema,
  SystemOneScoreAnswerSchema,
  SystemOneScoreQuestionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    SystemOneChoiceAnswer: SystemOneChoiceAnswerSchema,
    SystemOneChoiceQuestion: SystemOneChoiceQuestionSchema,
    SystemOneConfidence: SystemOneConfidenceSchema,
    SystemOneContent: SystemOneContentSchema,
    SystemOneNoulAnswer: SystemOneNoulAnswerSchema,
    SystemOneNoulQuestion: SystemOneNoulQuestionSchema,
    SystemOneProbabilities: SystemOneProbabilitiesSchema,
    SystemOneRequest: SystemOneRequestSchema,
    SystemOneResponse: SystemOneResponseSchema,
    SystemOneScoreAnswer: SystemOneScoreAnswerSchema,
    SystemOneScoreQuestion: SystemOneScoreQuestionSchema,
  })
  .post('/v1/systemone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemOneRequest',
    response: {
      200: 'SystemOneResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Answer typed questions',
      description:
        "Answer choice, yes/no, and scoring questions with a System One model, locally or in Ollama's cloud. Requires Ollama v0.35.0 or later, or v0.40.5 or later for cloud models. See the [decision guide](/capabilities/decision) for examples.\n",
      operationId: 'systemone',
      security: [{}, { bearerAuth: [] }],
    },
  })
