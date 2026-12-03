import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ExtensionConfigSchema, ExtensionConfigTagSchema } from '../components'

export const configurationHandler = new Hono().get(
  '/configuration',
  describeRoute({
    operationId: 'extensionConfiguration',
    responses: {
      '200': {
        content: {
          'application/jose': {
            schema: resolver(Schema.toStandardSchemaV1(ExtensionConfigSchema)),
          },
        },
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          ETag: { required: true, schema: ExtensionConfigTagSchema },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
      '304': {
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
    },
    summary: 'Configuration Resource',
    tags: ['config'],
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
        'if-none-match': Schema.optionalKey(ExtensionConfigTagSchema),
        'cache-control': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
