import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  WaveSchema,
} from '../components'

export const archiveWaveHandler = new Hono().post(
  '/ArchiveWave',
  describeRoute({
    operationId: 'ArchiveWave',
    description: 'Archive wave.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(WaveSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
