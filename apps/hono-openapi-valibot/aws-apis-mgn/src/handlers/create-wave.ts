import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  WaveSchema,
  TagValueSchema,
} from '../components'

export const createWaveHandler = new Hono().post(
  '/CreateWave',
  describeRoute({
    operationId: 'CreateWave',
    description: 'Create wave.',
    responses: {
      '201': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(WaveSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
          v.description('Wave description.'),
        ),
      ),
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Wave name.'),
      ),
      tags: v.optional(v.pipe(v.record(v.string(), TagValueSchema), v.description('Wave tags.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
