import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  UsVerificationsWritableSchema,
  UsVerificationsErrorResponse,
  UsVerificationsResponse,
} from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  describeRoute({
    operationId: 'us_verification',
    summary: 'Single Verify',
    description:
      'Verify a US or US territory address _with a live API key_. The address can be in components (e.g. `primary_line` is "210 King Street", `zip_code` is "94107") or as a single string (e.g. "210 King Street 94107"), but not as both. Requests using a test API key validate required fields but return empty values unless specific `primary_line` values are provided. See the [US Verifications Test Environment](#section/US-Verifications-Test-Env) for details.',
    tags: ['US Verifications'],
    responses: { '200': UsVerificationsResponse, default: UsVerificationsErrorResponse },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        case: Schema.Literals(['upper', 'proper']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('upper')),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UsVerificationsWritableSchema)),
  validator('form', Schema.toStandardSchemaV1(UsVerificationsWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
