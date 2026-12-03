import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
} from '../components'

export const edgeHandler = new Hono()
  .post(
    '/edge/validate',
    describeRoute({
      tags: ['Unleash Edge'],
      security: [{}],
      summary: 'Check which tokens are valid',
      description:
        'This operation accepts a list of tokens to validate. Unleash will validate each token you provide. For each valid token you provide, Unleash will return the token along with its type and which projects it has access to.',
      operationId: 'getValidTokens',
      responses: {
        '200': {
          description: 'validatedEdgeTokensSchema',
          content: { 'application/json': { schema: resolver(ValidatedEdgeTokensSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', TokenStringListSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge/issue-token',
    describeRoute({
      tags: ['Unleash Edge'],
      security: [{}],
      summary: 'Get or create valid tokens for the requested environment',
      description:
        'This operation accepts a list of environments/project pairs to return tokens for. If they do not exist, Unleash will generate them',
      operationId: 'edgeCreateOrReturnTokens',
      responses: {
        '200': {
          description: 'validatedEdgeTokensSchema',
          content: { 'application/json': { schema: resolver(ValidatedEdgeTokensSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', EdgeEnvironmentProjectsListSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
