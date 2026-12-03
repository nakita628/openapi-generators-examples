import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CallSchema,
  CallBatchResponseSchema,
  CreateCallDTOSchema,
  UpdateCallDTOSchema,
  DeleteCallDTOSchema,
} from '../components'

export const callHandler = new Hono()
  .get(
    '/call',
    describeRoute({
      operationId: 'CallController_findAll',
      summary: 'List Calls',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.array(CallSchema)) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.xor([CallSchema, CallBatchResponseSchema])) },
          },
        },
        '400': { description: 'Client/policy failure (limits, validation, missing resources)' },
        '500': { description: 'System failure (database, queue, or internal infra)' },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateCallDTOSchema),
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
          content: { 'application/json': { schema: resolver(CallSchema) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(CallSchema) } },
        },
        '503': {
          description:
            'Failed to erase call recordings; the call was not deleted. Retry the request.',
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('json', DeleteCallDTOSchema),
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
          content: { 'application/json': { schema: resolver(CallSchema) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateCallDTOSchema),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
