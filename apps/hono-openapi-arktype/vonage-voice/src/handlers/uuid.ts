import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DTMFRequestSchema,
  DTMFResponseSchema,
  GetCallResponseSchema,
  StartStreamRequestSchema,
  StartStreamResponseSchema,
  StartTalkRequestSchema,
  StartTalkResponseSchema,
  StopStreamResponseSchema,
  StopTalkResponseSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
} from '../components'

export const uuidHandler = new Hono()
  .get(
    '/:uuid',
    describeRoute({
      description: 'Get detail of a specific call',
      operationId: 'getCall',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCallResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get detail of a specific call',
      tags: ['Calls'],
    }),
    validator('param', type({ uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid',
    describeRoute({
      description: 'Modify an in progress call',
      operationId: 'updateCall',
      responses: {
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Modify an in progress call',
      tags: ['Calls'],
    }),
    validator('param', type({ uuid: 'string' })),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(UpdateCallRequestTransferNccoSchema).or(
                  UpdateCallRequestTransferAnswerUrlSchema,
                ),
              ).or(UpdateCallRequestHangupSchema),
            ).or(UpdateCallRequestMuteSchema),
          ).or(UpdateCallRequestUnmuteSchema),
        ).or(UpdateCallRequestEarmuffSchema),
      ).or(UpdateCallRequestUnearmuffSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/dtmf',
    describeRoute({
      description: 'Play DTMF tones into a call',
      operationId: 'startDTMF',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DTMFResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play DTMF tones into a call',
      tags: ['Play DTMF'],
    }),
    validator('param', type({ uuid: 'string' })),
    validator('json', DTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    describeRoute({
      description: 'Play an audio file into a call',
      operationId: 'startStream',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StartStreamResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play an audio file into a call',
      tags: ['Stream Audio'],
    }),
    validator('param', type({ uuid: 'string' })),
    validator('json', StartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/stream',
    describeRoute({
      description: 'Stop playing an audio file into a call',
      operationId: 'stopStream',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StopStreamResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Stop playing an audio file into a call',
      tags: ['Stream Audio'],
    }),
    validator('param', type({ uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/talk',
    describeRoute({
      description: 'Play text to speech into a call',
      operationId: 'startTalk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StartTalkResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play text to speech into a call',
      tags: ['Play TTS'],
    }),
    validator('param', type({ uuid: 'string' })),
    validator('json', StartTalkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/talk',
    describeRoute({
      description: 'Stop text to speech in a call',
      operationId: 'stopTalk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StopTalkResponseSchema) } },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Stop text to speech in a call',
      tags: ['Play TTS'],
    }),
    validator('param', type({ uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
