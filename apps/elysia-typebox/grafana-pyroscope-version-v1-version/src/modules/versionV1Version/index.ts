import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  VersionV1VersionRequestSchema,
  VersionV1VersionResponseSchema,
} from '../../components/schemas'
import { VersionV1VersionModel } from './model'

export const versionV1Version = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    VersionV1VersionRequest: VersionV1VersionRequestSchema,
    VersionV1VersionResponse: VersionV1VersionResponseSchema,
  })
  .post('/version.v1.Version/Version', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VersionV1VersionModel.versionV1VersionVersionHeaders,
    body: 'VersionV1VersionRequest',
    response: { 200: 'VersionV1VersionResponse', default: 'ConnectError' },
    detail: {
      tags: ['version.v1.Version'],
      summary: 'Version',
      operationId: 'version.v1.Version.Version',
    },
  })
