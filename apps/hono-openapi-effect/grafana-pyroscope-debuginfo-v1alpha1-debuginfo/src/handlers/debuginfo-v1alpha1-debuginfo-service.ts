import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoRequestSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoRequestSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadRequestSchema),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
