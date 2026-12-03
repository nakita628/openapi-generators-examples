import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  ErrorResponseSchema,
  GetAllVerificationsResponseSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    describeRoute({
      operationId: 'getAllVerifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAllVerificationsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all verificats for the user',
      tags: ['verifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications',
    describeRoute({
      operationId: 'addVerification',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddVerificationResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Start verification process for external email address or sms number',
      tags: ['verifications'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    describeRoute({
      operationId: 'verify',
      responses: {
        '200': { description: 'Successful operation' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not authorized or bad code',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Verify an email address or sms number with a code',
      tags: ['verifications'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ verification: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
