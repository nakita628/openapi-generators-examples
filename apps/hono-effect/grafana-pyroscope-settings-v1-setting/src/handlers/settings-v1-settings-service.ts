import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1SetSettingsRequestSchema,
} from '../components'

export const settingsV1SettingsServiceHandler = new Hono()
  .post(
    '/settings.v1.SettingsService/Delete',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SettingsV1DeleteSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Get',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SettingsV1GetSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Set',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SettingsV1SetSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
