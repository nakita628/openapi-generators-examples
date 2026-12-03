import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      z.object({
        stream_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', z.object({ stream_name: z.string() })),
    validator('query', z.object({ src: z.string().default('').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', z.object({ stream_name: z.string() })),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', z.object({ stream_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
