import { Elysia } from 'elysia'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  EdgeTokenSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
} from '../../components/schemas'
import { EdgeModel } from './model'

export const edge = new Elysia()
  .model({
    EdgeEnvironmentProjectsListSchema: EdgeEnvironmentProjectsListSchemaSchema,
    EdgeTokenSchema: EdgeTokenSchemaSchema,
    TokenStringListSchema: TokenStringListSchemaSchema,
    ValidatedEdgeTokensSchema: ValidatedEdgeTokensSchemaSchema,
  })
  .post('/edge/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenStringListSchema',
    response: {
      200: 'ValidatedEdgeTokensSchema',
      400: EdgeModel.getValidTokensResponse400,
      413: EdgeModel.getValidTokensResponse413,
      415: EdgeModel.getValidTokensResponse415,
    },
    detail: {
      tags: ['Unleash Edge'],
      summary: 'Check which tokens are valid',
      description:
        'This operation accepts a list of tokens to validate. Unleash will validate each token you provide. For each valid token you provide, Unleash will return the token along with its type and which projects it has access to.',
      operationId: 'getValidTokens',
      security: [{}],
    },
  })
  .post('/edge/issue-token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EdgeEnvironmentProjectsListSchema',
    response: {
      200: 'ValidatedEdgeTokensSchema',
      400: EdgeModel.edgeCreateOrReturnTokensResponse400,
      403: EdgeModel.edgeCreateOrReturnTokensResponse403,
      413: EdgeModel.edgeCreateOrReturnTokensResponse413,
      415: EdgeModel.edgeCreateOrReturnTokensResponse415,
    },
    detail: {
      tags: ['Unleash Edge'],
      summary: 'Get or create valid tokens for the requested environment',
      description:
        'This operation accepts a list of environments/project pairs to return tokens for. If they do not exist, Unleash will generate them',
      operationId: 'edgeCreateOrReturnTokens',
      security: [{}],
    },
  })
