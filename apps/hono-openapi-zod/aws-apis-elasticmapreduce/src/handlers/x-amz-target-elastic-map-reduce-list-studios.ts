import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListStudiosOutputSchema,
  ListStudiosInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListStudiosHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudios',
  describeRoute({
    operationId: 'ListStudios',
    description:
      'Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStudiosOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ Marker: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('ElasticMapReduce.ListStudios'),
    }),
  ),
  validator('json', ListStudiosInputSchema),
  (c) => { throw new Error('Not implemented') },
)
