import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const uuidHandler = new Hono()
  .get(
    '/:uuid',
    describeRoute({
      description: 'Get detail of a specific call',
      operationId: 'getCall',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetCallResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get detail of a specific call',
      tags: ['Calls'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          UpdateCallRequestTransferNccoSchema,
          UpdateCallRequestTransferAnswerUrlSchema,
          UpdateCallRequestHangupSchema,
          UpdateCallRequestMuteSchema,
          UpdateCallRequestUnmuteSchema,
          UpdateCallRequestEarmuffSchema,
          UpdateCallRequestUnearmuffSchema,
        ]),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DTMFResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play DTMF tones into a call',
      tags: ['Play DTMF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator('json', toStandardSchemaV1(DTMFRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    describeRoute({
      description: 'Play an audio file into a call',
      operationId: 'startStream',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StartStreamResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play an audio file into a call',
      tags: ['Stream Audio'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator('json', toStandardSchemaV1(StartStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/stream',
    describeRoute({
      description: 'Stop playing an audio file into a call',
      operationId: 'stopStream',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StopStreamResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Stop playing an audio file into a call',
      tags: ['Stream Audio'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/talk',
    describeRoute({
      description: 'Play text to speech into a call',
      operationId: 'startTalk',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StartTalkResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Play text to speech into a call',
      tags: ['Play TTS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator('json', toStandardSchemaV1(StartTalkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/talk',
    describeRoute({
      description: 'Stop text to speech in a call',
      operationId: 'stopTalk',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StopTalkResponseSchema)) },
          },
          description: 'Ok',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Stop text to speech in a call',
      tags: ['Play TTS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
