import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  HTTPValidationErrorSchema,
  StatusCallSchema,
  VerifyNameSchema,
  VerifyPhoneSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/call',
    describeRoute({
      operationId: 'status_call_api_v1_status_call_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusCallSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Status Call',
    }),
    validator('query', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/sku',
    describeRoute({
      operationId: 'status_sku_api_v1_status_sku_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusCallSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Status Sku',
    }),
    validator('query', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/name',
    describeRoute({
      operationId: 'verify_name_api_v1_verify_name_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyNameSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Name',
    }),
    validator(
      'query',
      v.object({ query: v.string(), state: v.optional(v.string()), city: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    describeRoute({
      operationId: 'verify_business_api_v1_verify_phone_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyPhoneSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Business',
    }),
    validator(
      'query',
      v.object({
        query: v.string(),
        locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    describeRoute({
      operationId: 'verify_sku_api_v1_verify_sku_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyPhoneSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Sku',
    }),
    validator(
      'query',
      v.object({
        query: v.string(),
        locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
