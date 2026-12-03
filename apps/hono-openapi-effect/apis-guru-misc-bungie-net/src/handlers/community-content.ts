import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ForumPostSearchResponseSchema } from '../components'

export const communityContentHandler = new Hono().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page/',
  describeRoute({
    deprecated: false,
    description: 'Returns community content.',
    operationId: 'CommunityContent.GetCommunityContent',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  DetailedErrorTrace: Schema.optionalKey(Schema.String),
                  ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  ErrorStatus: Schema.optionalKey(Schema.String),
                  Message: Schema.optionalKey(Schema.String),
                  MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                  ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                }),
              ),
            ),
          },
        },
        description:
          'Look at the Response property for more information about the nature of this response',
      },
    },
    tags: ['CommunityContent'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mediaFilter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        sort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
