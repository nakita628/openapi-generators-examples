import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema } from '../components'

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

export const go2rtcHandler = new Hono()
  .get(
    '/go2rtc/streams',
    describeRoute({
      tags: ['Camera'],
      summary: 'Go2Rtc Streams',
      operationId: 'go2rtc_streams_go2rtc_streams_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name',
    describeRoute({
      tags: ['Camera'],
      summary: 'Go2Rtc Camera Stream',
      operationId: 'go2rtc_camera_stream_go2rtc_streams__stream_name__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ stream_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    describeRoute({
      tags: ['Camera'],
      summary: 'Go2Rtc Add Stream',
      description:
        '**Access:** Admin role required.\n\nAdd or update a go2rtc stream configuration.',
      operationId: 'go2rtc_add_stream_go2rtc_streams__stream_name__put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stream_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ src: Type.Optional(Type.String({ default: '' })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    describeRoute({
      tags: ['Camera'],
      summary: 'Go2Rtc Delete Stream',
      description: '**Access:** Admin role required.\n\nDelete a go2rtc stream.',
      operationId: 'go2rtc_delete_stream_go2rtc_streams__stream_name__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stream_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    describeRoute({
      tags: ['Camera'],
      summary: 'Go2Rtc Stream Bitrate',
      description:
        "**Access:** Admin role required.\n\nMeasure a go2rtc stream's bitrate over a few seconds.",
      operationId: 'go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stream_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
