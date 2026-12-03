import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrGroupsDiscussTopicsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getInfo',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        group_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
        ),
        topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
