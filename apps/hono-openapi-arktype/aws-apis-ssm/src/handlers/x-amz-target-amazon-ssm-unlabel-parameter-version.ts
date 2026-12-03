import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  ParameterNotFoundSchema,
  ParameterVersionNotFoundSchema,
  UnlabelParameterVersionResultSchema,
  UnlabelParameterVersionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUnlabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
  describeRoute({
    operationId: 'UnlabelParameterVersion',
    description: 'Remove a label or labels from a parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UnlabelParameterVersionResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
      },
      '482': {
        description: 'ParameterNotFound',
        content: { 'application/json': { schema: resolver(ParameterNotFoundSchema) } },
      },
      '483': {
        description: 'ParameterVersionNotFound',
        content: { 'application/json': { schema: resolver(ParameterVersionNotFoundSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UnlabelParameterVersion'",
    }),
  ),
  validator('json', UnlabelParameterVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
