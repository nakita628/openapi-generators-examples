import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/version',
    describeRoute({
      summary: 'Get Version',
      description: 'Get the Ray Jobs API version and the Ray version running on the cluster.\n',
      responses: {
        '200': {
          description: 'The Ray Jobs API version and the Ray version running on the cluster.\n',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  version: z
                    .string()
                    .meta({ description: 'The version of the Ray Jobs API running on the server.' })
                    .exactOptional(),
                  ray_version: z
                    .string()
                    .meta({ description: 'The version of Ray running on the server.' })
                    .exactOptional(),
                  ray_commit: z
                    .string()
                    .meta({ description: 'The commit of Ray running on the server.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    describeRoute({
      summary: 'List Jobs',
      description: 'List all submitted jobs in the cluster and their details.\n',
      responses: {
        '200': {
          description: 'The details of the jobs.\n',
          content: { 'application/json': { schema: resolver(z.array(JobDetailsSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs',
    describeRoute({
      summary: 'Submit Job',
      description: 'Submit a job to the cluster.\n',
      responses: {
        '200': {
          description: 'The ID of the submitted job.\n',
          content: { 'application/json': { schema: resolver(JobSubmitResponseSchema) } },
        },
        '400': {
          description: 'A TypeError or ValueError was raised when submitting the job.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '500': {
          description: 'An internal error occurred when submitting the job.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('json', JobSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id',
    describeRoute({
      summary: 'Get Job Details',
      description: 'Get the status and details of a job.\n',
      responses: {
        '200': {
          description: 'The details of the job.\n',
          content: { 'application/json': { schema: resolver(JobDetailsSchema) } },
        },
        '404': {
          description: 'The job does not exist.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:submission_id',
    describeRoute({
      summary: 'Delete Job',
      description: 'Delete a job that is already in a terminal state.\n',
      responses: {
        '200': {
          description: 'Whether the job was deleted.\n',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  deleted: z
                    .boolean()
                    .meta({ description: 'Whether the job was deleted.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The job was not submitted via the Ray Jobs API, so it cannot be deleted.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '404': {
          description: 'The job does not exist.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '500': {
          description:
            'An internal error occurred when deleting the job, or the job was not in a terminal state.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:submission_id/stop',
    describeRoute({
      summary: 'Stop Job',
      description: 'Stop a job.\n',
      responses: {
        '200': {
          description: 'Whether the job was stopped.\n',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  stopped: z
                    .boolean()
                    .meta({ description: 'Whether the job was stopped.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The job was not submitted via the Ray Jobs API, so it cannot be stopped.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '404': {
          description: 'The job does not exist.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '500': {
          description: 'An internal error occurred when stopping the job.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs',
    describeRoute({
      summary: 'Get Job Logs',
      description: 'Get the logs of a job.\n',
      responses: {
        '200': {
          description: 'The logs of the job.\n',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  logs: z.string().meta({ description: 'The logs of the job.' }).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'The job was not submitted via the Ray Jobs API, so its logs cannot be retrieved.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '404': {
          description: 'The job does not exist.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '500': {
          description: 'An internal error occurred when getting the logs of the job.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    describeRoute({
      summary: 'Tail Job Logs',
      description:
        'WebSocket endpoint for tailing the logs of a job\n(Not documented in OpenAPI, see\nhttps://docs.ray.io/en/latest/_modules/ray/dashboard/modules/job/sdk.html#JobSubmissionClient.tail_job_logs\nfor example usage).\n',
      responses: {
        '400': {
          description:
            'The job was not submitted via the Ray Jobs API, so its logs cannot be retrieved.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
        '404': {
          description: 'The job does not exist.\n',
          content: {
            'text/plain': {
              schema: resolver(z.string().meta({ description: 'The error message.' })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
