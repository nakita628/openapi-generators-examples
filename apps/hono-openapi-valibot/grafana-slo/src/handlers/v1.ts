import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiErrorResponseSchema,
  ApiReportCreateResponseSchema,
  ApiReportListResponseSchema,
  ApiSLOCreateResponseSchema,
  ApiSLOListResponseSchema,
  ReportV1ReportSchema,
  SloV00SloSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/report',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiReportListResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/report',
    describeRoute({
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(ApiReportCreateResponseSchema) } },
          description: 'Accepted',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('json', ReportV1ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/report/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportV1ReportSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/report/:id',
    describeRoute({
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ReportV1ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/report/:id',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/slo',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiSLOListResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/slo',
    describeRoute({
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(ApiSLOCreateResponseSchema) } },
          description: 'Accepted',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('json', SloV00SloSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/slo/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SloV00SloSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/slo/:id',
    describeRoute({
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', SloV00SloSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/slo/:id',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
