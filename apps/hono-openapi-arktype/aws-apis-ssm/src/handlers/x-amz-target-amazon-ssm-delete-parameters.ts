import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DeleteParametersResultSchema,
  DeleteParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameters',
  describeRoute({
    operationId: 'DeleteParameters',
    description:
      'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteParametersResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AmazonSSM.DeleteParameters'",
    }),
  ),
  validator('json', DeleteParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
