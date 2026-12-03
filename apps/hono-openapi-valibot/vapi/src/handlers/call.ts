import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(CallSchema)) } },
        },
      },
      tags: ['Calls'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          assistantId: v.string(),
          phoneNumberId: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
              schema: resolver(v.union([CallSchema, CallBatchResponseSchema])),
            },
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
