import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CallSchema,
  CallBatchResponseSchema,
  CreateCallDTOSchema,
  UpdateCallDTOSchema,
  DeleteCallDTOSchema,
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

export const callHandler = new Hono()
  .get(
    '/call',
    describeRoute({
      operationId: 'CallController_findAll',
      summary: 'List Calls',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CallSchema))) },
          },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          assistantId: Type.Optional(Type.String()),
          phoneNumberId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/call',
    describeRoute({
      operationId: 'CallController_create',
      summary: 'Create Call',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([CallSchema, CallBatchResponseSchema])),
              ),
            },
          },
        },
        '400': { description: 'Client/policy failure (limits, validation, missing resources)' },
        '500': { description: 'System failure (database, queue, or internal infra)' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateCallDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id',
    describeRoute({
      operationId: 'CallController_findOne',
      summary: 'Get Call',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CallSchema)) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/call/:id',
    describeRoute({
      operationId: 'CallController_deleteCallData',
      summary: 'Delete Call',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CallSchema)) } },
        },
        '503': {
          description:
            'Failed to erase call recordings; the call was not deleted. Retry the request.',
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(DeleteCallDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/call/:id',
    describeRoute({
      operationId: 'CallController_update',
      summary: 'Update Call',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CallSchema)) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateCallDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/mono-recording',
    describeRoute({
      operationId: 'CallArtifactController_monoRecordingDownload',
      summary: 'Download Call Mono Recording',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the recording.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/stereo-recording',
    describeRoute({
      operationId: 'CallArtifactController_stereoRecordingDownload',
      summary: 'Download Call Stereo Recording',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the recording.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/video-recording',
    describeRoute({
      operationId: 'CallArtifactController_videoRecordingDownload',
      summary: 'Download Call Video Recording',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the video.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/customer-recording',
    describeRoute({
      operationId: 'CallArtifactController_customerRecordingDownload',
      summary: 'Download Call Customer Recording',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the recording.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/assistant-recording',
    describeRoute({
      operationId: 'CallArtifactController_assistantRecordingDownload',
      summary: 'Download Call Assistant Recording',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the recording.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/pcap',
    describeRoute({
      operationId: 'CallArtifactController_pcapDownload',
      summary: 'Download Call Packet Capture (pcap)',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the pcap file.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call/:id/call-logs',
    describeRoute({
      operationId: 'CallArtifactController_callLogsDownload',
      summary: 'Download Call Logs',
      responses: {
        '200': { description: '' },
        '302': { description: 'Redirect to a short-lived presigned URL for the log file.' },
        '401': { description: 'Unauthorized — missing or invalid API token.' },
        '404': { description: 'Artifact not found.' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
