import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _400Response } from '../components'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  describeRoute({
    summary: 'Request remote follow',
    operationId: 'RemoteFollow',
    tags: ['Internal', 'Social'],
    responses: {
      '200': {
        description: 'Contains redirect URL remote follow follow',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ redirectUrl: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
      },
      '400': _400Response,
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
