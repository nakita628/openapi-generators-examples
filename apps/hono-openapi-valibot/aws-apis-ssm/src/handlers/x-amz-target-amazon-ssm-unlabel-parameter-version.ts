import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.UnlabelParameterVersion'),
    }),
  ),
  validator('json', UnlabelParameterVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
