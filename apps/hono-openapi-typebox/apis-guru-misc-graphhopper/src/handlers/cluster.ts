import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  ClusterRequestSchema,
  ClusterResponseSchema,
  InternalErrorMessageSchema,
  JobIdSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const clusterHandler = new Hono()
  .post(
    '/cluster',
    describeRoute({
      description:
        '\nThe Cluster endpoint is used with a POST request towards\n`https://graphhopper.com/api/1/cluster?key=<your_key>`. The solution will be provided in the JSON response.\nPlease note that for problems that take longer than 10 seconds a bad request error is returned.\nIn this case please use the asynchronous [Batch Cluster Endpoint](#operation/asyncClusteringProblem) instead.\n',
      operationId: 'solveClusteringProblem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterResponseSchema)) },
          },
          description: 'A response containing the solution',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Error occurred when reading the request. Request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalErrorMessageSchema)),
            },
          },
          description: 'Error occurred on server side.',
        },
      },
      summary: 'POST Cluster Endpoint',
      tags: ['Cluster API'],
    }),
    validator('json', toStandardSchemaV1(ClusterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/calculate',
    describeRoute({
      description:
        '\nPrefer the [synchronous endpoint](#operation/solveClusteringProblem) and use this Batch Cluster endpoint for\nlong running problems only. The work flow is asynchronous:\n\n- send a POST request towards `https://graphhopper.com/api/1/cluster/calculate?key=<your_key>` and fetch the job_id.\n- poll the solution every 500ms until it gives `status=finished`. Do this with a GET request\n  towards `https://graphhopper.com/api/1/cluster/solution/<job_id>?key=<your_key>`.\n',
      operationId: 'asyncClusteringProblem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobIdSchema)) } },
          description:
            'A jobId you can use to retrieve your solution from the server - see solution endpoint.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
          links: {
            GetSolutionByJobId: {
              description:
                'The `job_id` value returned in the response can be used as the `jobId` parameter in `GET /vrp/{jobId}`.\n',
              operationId: 'getSolution',
              parameters: { jobId: '$response.body#/job_id' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Error occurred when reading client request. Request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalErrorMessageSchema)),
            },
          },
          description: 'Error occurred on server side.',
        },
      },
      summary: 'Batch Cluster Endpoint',
      tags: ['Cluster API'],
    }),
    validator('json', toStandardSchemaV1(ClusterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/solution/:jobId',
    describeRoute({
      description:
        'This endpoint returns the solution of the clustering problems submitted to the [Batch Cluster endpoint](#operation/asyncClusteringProblem).\nYou can fetch it with the job_id, you have been sent.\n',
      operationId: 'getClusterSolution',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterResponseSchema)) },
          },
          description: 'A response containing the solution',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Error occurred on client side such as invalid input.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        description: 'Error message',
                        examples: ['Invalid job_id 73314c89-ee4b-459c-aca4-0ad6d6e558da'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.String({
                        description: 'status',
                        examples: ['finished'],
                        default: 'finished',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Requested solution could not be found.',
        },
        '500': { description: 'Error occurred on server side.' },
      },
      summary: 'GET Batch Solution Endpoint',
      tags: ['Cluster API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
