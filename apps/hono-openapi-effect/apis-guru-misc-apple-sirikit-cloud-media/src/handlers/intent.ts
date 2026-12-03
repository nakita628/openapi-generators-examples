import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddMediaIntentHandlingInvocationSchema,
  AddMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
} from '../components'

export const intentHandler = new Hono()
  .post(
    '/intent/addMedia',
    describeRoute({
      operationId: 'addMediaIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AddMediaIntentHandlingInvocationResponseSchema),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'addMedia',
      tags: ['intent'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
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
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'request-timeout': Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1)),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AddMediaIntentHandlingInvocationSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/playMedia',
    describeRoute({
      operationId: 'playMediaIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PlayMediaIntentHandlingInvocationResponseSchema),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'playMedia',
      tags: ['intent'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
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
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'request-timeout': Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1)),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(PlayMediaIntentHandlingInvocationSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/updateMediaAffinity',
    describeRoute({
      operationId: 'updateMediaAffinityIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'updateMediaAffinity',
      tags: ['intent'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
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
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'request-timeout': Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1)),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
