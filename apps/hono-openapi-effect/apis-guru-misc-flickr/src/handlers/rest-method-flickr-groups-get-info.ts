import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GroupSchema, StatSchema } from '../components'

export const restMethodFlickrGroupsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.getInfo',
  describeRoute({
    description: 'Get information about a group',
    operationId: 'getGroupByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  group: Schema.optionalKey(GroupSchema),
                  stat: Schema.optionalKey(StatSchema),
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
        group_path_alias: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
