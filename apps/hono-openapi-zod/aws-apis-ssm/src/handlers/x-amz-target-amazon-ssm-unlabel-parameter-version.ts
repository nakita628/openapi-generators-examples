import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.UnlabelParameterVersion'),
    }),
  ),
  validator('json', UnlabelParameterVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
