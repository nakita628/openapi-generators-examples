import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      deprecated: false,
      description: 'List all the available jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
                example: [
                  '088d9652-7ca3-4dfc-ba70-8da881f13e7e',
                  '1461a56a-f046-47c3-bf2c-ad891dff319a',
                  '4e22e7a9-467f-4957-8ab5-4a86834e66e6',
                  '...',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List jobs',
      tags: ['Jobs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve detailed information about the job whose identifier is provided in the URL: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object detailing the job',
                example: {
                  CompletionTime: '20201227T161842.520129',
                  Content: {
                    ArchiveSizeMB: 22,
                    Description: 'REST API',
                    InstancesCount: 232,
                    UncompressedSizeMB: 64,
                  },
                  CreationTime: '20201227T161836.428311',
                  EffectiveRuntime: 6.081,
                  ErrorCode: 0,
                  ErrorDescription: 'Success',
                  ID: '645ecb02-7c0e-4465-b767-df873222dcfb',
                  Priority: 0,
                  Progress: 100,
                  State: 'Success',
                  Timestamp: '20201228T160340.253201',
                  Type: 'Media',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get job',
      tags: ['Jobs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id/cancel',
    describeRoute({
      deprecated: false,
      description:
        'Cancel the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Empty JSON object in the case of a success' },
            },
          },
          description: '',
        },
      },
      summary: 'Cancel job',
      tags: ['Jobs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id/pause',
    describeRoute({
      deprecated: false,
      description:
        'Pause the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Empty JSON object in the case of a success' },
            },
          },
          description: '',
        },
      },
      summary: 'Pause job',
      tags: ['Jobs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id/resubmit',
    describeRoute({
      deprecated: false,
      description:
        'Resubmit the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Empty JSON object in the case of a success' },
            },
          },
          description: '',
        },
      },
      summary: 'Resubmit job',
      tags: ['Jobs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:id/resume',
    describeRoute({
      deprecated: false,
      description:
        'Resume the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Empty JSON object in the case of a success' },
            },
          },
          description: '',
        },
      },
      summary: 'Resume job',
      tags: ['Jobs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id/:key',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve some output produced by a job. As of Orthanc 1.8.2, only the jobs that generate a DICOMDIR media or a ZIP archive provide such an output (with `key` equals to `archive`).',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              examples: {},
              schema: { description: 'Content of the output of the job' },
            },
          },
          description: '',
        },
      },
      summary: 'Get job output',
      tags: ['Jobs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
