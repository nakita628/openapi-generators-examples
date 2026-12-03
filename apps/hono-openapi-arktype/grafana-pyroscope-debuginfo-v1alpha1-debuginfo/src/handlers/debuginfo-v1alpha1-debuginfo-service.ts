import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectErrorSchema,
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoResponseSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
  DebuginfoV1alpha1UploadFinishedResponseSchema,
} from '../components'

export const debuginfoV1alpha1DebuginfoServiceHandler = new Hono()
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    describeRoute({
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'DeleteDebuginfo',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.DeleteDebuginfo',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DebuginfoV1alpha1DeleteDebuginfoResponseSchema),
            },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', DebuginfoV1alpha1DeleteDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    describeRoute({
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ListDebuginfo',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.ListDebuginfo',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DebuginfoV1alpha1ListDebuginfoResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', DebuginfoV1alpha1ListDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    describeRoute({
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ShouldInitiateUpload',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.ShouldInitiateUpload',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema),
            },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', DebuginfoV1alpha1ShouldInitiateUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    describeRoute({
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'UploadFinished',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.UploadFinished',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DebuginfoV1alpha1UploadFinishedResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', DebuginfoV1alpha1UploadFinishedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
