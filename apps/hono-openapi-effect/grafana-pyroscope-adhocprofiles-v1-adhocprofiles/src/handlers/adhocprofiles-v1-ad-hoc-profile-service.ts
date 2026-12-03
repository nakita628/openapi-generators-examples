import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  ConnectErrorSchema,
} from '../components'

export const adhocprofilesV1AdHocProfileServiceHandler = new Hono()
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Computes a diff flamegraph from two previously uploaded profiles.',
      description: 'Computes a diff flamegraph from two previously uploaded profiles.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Diff',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffResponseSchema),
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
    validator('json', Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Get',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one  for the upload method.',
      description:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one\n for the upload method.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Get',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema),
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
    validator('json', Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/List',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Retrieves a list of profiles found in the underlying store.',
      description: 'Retrieves a list of profiles found in the underlying store.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.List',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListResponseSchema),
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
    validator('json', Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response  contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      description:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response\n contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Upload',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema),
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
    validator('json', Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
