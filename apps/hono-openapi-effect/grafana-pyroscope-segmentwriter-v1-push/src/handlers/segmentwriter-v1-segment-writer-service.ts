import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConnectErrorSchema,
  SegmentwriterV1PushRequestSchema,
  SegmentwriterV1PushResponseSchema,
} from '../components'

export const segmentwriterV1SegmentWriterServiceHandler = new Hono().post(
  '/segmentwriter.v1.SegmentWriterService/Push',
  describeRoute({
    tags: ['segmentwriter.v1.SegmentWriterService'],
    summary: 'Push',
    operationId: 'segmentwriter.v1.SegmentWriterService.Push',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SegmentwriterV1PushResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(SegmentwriterV1PushRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
