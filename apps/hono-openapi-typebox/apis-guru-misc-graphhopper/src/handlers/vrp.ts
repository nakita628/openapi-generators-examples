import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  InternalErrorMessageSchema,
  JobIdSchema,
  RequestSchema,
  ResponseSchema,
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

export const vrpHandler = new Hono()
  .post(
    '/vrp',
    describeRoute({
      description:
        '\nTo get started with the Route Optimization API, please read the [introduction](#tag/Route-Optimization-API).\n\nTo solve a new vehicle routing problem, make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp?key=<your_key>\n```\n\nIt returns the solution to this problem in the JSON response.\n\nPlease note that this URL is very well suited to solve minor problems.\nLarger vehicle routing problems, which take longer than 10 seconds to solve, cannot be solved.\nTo solve them, please use the [batch mode URL](#operation/asyncVRP) instead.\n',
      operationId: 'solveVRP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) } },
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
      summary: 'POST route optimization problem',
      tags: ['Route Optimization API'],
    }),
    validator('json', toStandardSchemaV1(RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vrp/optimize',
    describeRoute({
      description:
        "\nTo solve a vehicle routing problem, perform the following steps:\n\n1.) Make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp/optimize?key=<your_key>\n```\n\nIt returns a job id (job_id).\n\n2.) Take the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nWe recommend to query the solution every 500ms until it returns 'status=finished'.\n\n**Note**: Since the workflow is a bit more cumbersome and since you lose some time in fetching the solution, you should always prefer\nthe [synchronous endpoint](#operation/solveVRP). You should use the batch mode only for long running problems.\n",
      operationId: 'asyncVRP',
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
      summary: 'POST route optimization problem (batch mode)',
      tags: ['Route Optimization API'],
    }),
    validator('json', toStandardSchemaV1(RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vrp/solution/:jobId',
    describeRoute({
      description:
        '\nTake the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nYou get the job id by sending a vehicle routing problem to the [batch mode URL](#operation/asyncVRP).\n',
      operationId: 'getSolution',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) } },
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
      summary: 'GET the solution (batch mode)',
      tags: ['Route Optimization API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
