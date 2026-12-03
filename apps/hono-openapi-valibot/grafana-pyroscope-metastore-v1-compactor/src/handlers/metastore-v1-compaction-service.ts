import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectErrorSchema,
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
} from '../components'

export const metastoreV1CompactionServiceHandler = new Hono()
  .post(
    '/metastore.v1.CompactionService/DeleteDatasets',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      description:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      operationId: 'metastore.v1.CompactionService.DeleteDatasets',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1DeleteDatasetsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1DeleteDatasetsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.CompactionService/ListCompactionJobs',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary: 'Read-only snapshot of queued and assigned jobs.',
      description: 'Read-only snapshot of queued and assigned jobs.',
      operationId: 'metastore.v1.CompactionService.ListCompactionJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1ListCompactionJobsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1ListCompactionJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.CompactionService/PollCompactionJobs',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary: 'Used to both retrieve jobs and update the jobs status at the same time.',
      description: 'Used to both retrieve jobs and update the jobs status at the same time.',
      operationId: 'metastore.v1.CompactionService.PollCompactionJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1PollCompactionJobsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1PollCompactionJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
