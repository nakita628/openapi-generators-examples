import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssignVendorDTOSchema,
  FileMetadataDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobDtoSchema,
  JobFilesDTOSchema,
  JobStatusDTOSchema,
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

export const jobsHandler = new Hono()
  .get(
    '/jobs/:jobId',
    describeRoute({
      description: 'Returns job details by jobId.',
      operationId: 'getJobDetails',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/jobs/getJobDetails.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(JobDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns job details by jobId.',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/dates',
    describeRoute({
      description: 'Updates dates of a given job.',
      operationId: 'updateDates',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates dates of a given job.',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(JobDatesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files',
    describeRoute({
      description: 'Returns list of input and output files of a job.',
      operationId: 'getJobFiles',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/jobs/getJobFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(JobFilesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of input and output files of a job.',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:jobId/files/output',
    describeRoute({
      operationId: 'assignFileToJobOutput',
      responses: {
        default: {
          content: { 'application/vnd.xtrf-v1+json;charset=UTF-8': {} },
          description: 'default response',
        },
      },
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    describeRoute({
      description: 'Returns file metadata.',
      operationId: 'getJobFiles_1',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/jobs/getJobFileMetadata.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FileMetadataDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns file metadata.',
      tags: ['Jobs (Classic)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String(),
          fileId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/instructions',
    describeRoute({
      description: 'Updates instructions for a job.',
      operationId: 'updateInstructions',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates instructions for a job.',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(InstructionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/status',
    describeRoute({
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      operationId: 'changeStatus',
      responses: { '204': { description: 'Success' } },
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(JobStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/vendor',
    describeRoute({
      description: 'Assigns vendor to a job in a project.',
      operationId: 'assignVendor',
      responses: { '204': { description: 'Success' } },
      summary: 'Assigns vendor to a job in a project.',
      tags: ['Jobs (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(AssignVendorDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
