import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  JobValidateRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostJobValidateResponseResponse,
} from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  describeRoute({
    operationId: 'PostJobValidateRequest',
    responses: {
      '200': PostJobValidateResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Jobs'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        region: Schema.optionalKey(Schema.String),
        namespace: Schema.optionalKey(Schema.String),
        idempotency_token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(JobValidateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
