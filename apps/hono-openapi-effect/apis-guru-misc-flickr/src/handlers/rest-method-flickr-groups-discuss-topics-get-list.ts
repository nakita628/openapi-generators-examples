import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TopicSchema } from '../components'

export const restMethodFlickrGroupsDiscussTopicsGetListHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getList',
  describeRoute({
    description: 'Get a list of discussion topics in a group.',
    operationId: 'getGroupDiscussionsByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  iconfarm: Schema.optionalKey(Schema.Number),
                  iconserver: Schema.optionalKey(Schema.Number),
                  ispoolmoderated: Schema.optionalKey(Schema.Boolean),
                  lang: Schema.optionalKey(Schema.String),
                  members: Schema.optionalKey(Schema.Number),
                  name: Schema.optionalKey(Schema.String),
                  page: Schema.optionalKey(Schema.Number),
                  pages: Schema.optionalKey(Schema.Number),
                  per_page: Schema.optionalKey(Schema.Number),
                  privacy: Schema.optionalKey(Schema.Number),
                  topics: Schema.optionalKey(Schema.Array(TopicSchema)),
                  total: Schema.optionalKey(Schema.Number),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        group_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
        ),
        page: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        per_page: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
