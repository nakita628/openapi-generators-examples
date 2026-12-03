import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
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
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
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
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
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
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', DebuginfoV1alpha1UploadFinishedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
