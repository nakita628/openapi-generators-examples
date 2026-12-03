import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { Go2rtcModel } from './model'

export const go2rtc = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/go2rtc/streams', () => { throw new Error('Not implemented') }, {
    response: { 200: Go2rtcModel.go2rtc_streams_go2rtc_streams_getResponse200 },
    detail: {
      tags: ['Camera'],
      summary: 'Go2Rtc Streams',
      description: '**Access:** Any authenticated user.',
      operationId: 'go2rtc_streams_go2rtc_streams_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/go2rtc/streams/:stream_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: Go2rtcModel.go2rtc_camera_stream_go2rtc_streams__stream_name__getParams,
    response: {
      200: Go2rtcModel.go2rtc_camera_stream_go2rtc_streams__stream_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Go2Rtc Camera Stream',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'go2rtc_camera_stream_go2rtc_streams__stream_name__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .put('/go2rtc/streams/:stream_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Go2rtcModel.go2rtc_add_stream_go2rtc_streams__stream_name__putParams,
    query: Go2rtcModel.go2rtc_add_stream_go2rtc_streams__stream_name__putQuery,
    response: {
      200: Go2rtcModel.go2rtc_add_stream_go2rtc_streams__stream_name__putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Go2Rtc Add Stream',
      description:
        '**Access:** Admin role required.\n\nAdd or update a go2rtc stream configuration.',
      operationId: 'go2rtc_add_stream_go2rtc_streams__stream_name__put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/go2rtc/streams/:stream_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: Go2rtcModel.go2rtc_delete_stream_go2rtc_streams__stream_name__deleteParams,
    response: {
      200: Go2rtcModel.go2rtc_delete_stream_go2rtc_streams__stream_name__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Go2Rtc Delete Stream',
      description: '**Access:** Admin role required.\n\nDelete a go2rtc stream.',
      operationId: 'go2rtc_delete_stream_go2rtc_streams__stream_name__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/go2rtc/streams/:stream_name/bitrate', ({ params }) => { throw new Error('Not implemented') }, {
    params: Go2rtcModel.go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_getParams,
    response: {
      200: Go2rtcModel.go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Go2Rtc Stream Bitrate',
      description:
        "**Access:** Admin role required.\n\nMeasure a go2rtc stream's bitrate over a few seconds.",
      operationId: 'go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
