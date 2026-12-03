import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  BatchDescribeSimulationJobResponseSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const batchDescribeSimulationJobHandler = new Hono().post(
  '/batchDescribeSimulationJob',
  describeRoute({
    operationId: 'BatchDescribeSimulationJob',
    description: 'Describes one or more simulation jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchDescribeSimulationJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      jobs: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
