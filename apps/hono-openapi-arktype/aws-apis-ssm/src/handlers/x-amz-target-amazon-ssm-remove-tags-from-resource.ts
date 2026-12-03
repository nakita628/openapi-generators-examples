import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  RemoveTagsFromResourceResultSchema,
  RemoveTagsFromResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmRemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
  describeRoute({
    operationId: 'RemoveTagsFromResource',
    description: 'Removes tag keys from the specified resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RemoveTagsFromResourceResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceType',
        content: { 'application/json': { schema: resolver(InvalidResourceTypeSchema) } },
      },
      '481': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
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
      'x-amz-target': "'AmazonSSM.RemoveTagsFromResource'",
    }),
  ),
  validator('json', RemoveTagsFromResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
