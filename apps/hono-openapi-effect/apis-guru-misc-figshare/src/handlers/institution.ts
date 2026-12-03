import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorMessageSchema, ResponseMessageSchema } from '../components'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  describeRoute({
    description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
    operationId: 'institution_hrfeed_upload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResponseMessageSchema)),
          },
        },
        description: 'OK',
      },
      '400': { description: 'Bad Request' },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
        },
        description: 'Forbidden',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ OAuth2: ['all'] }],
    summary: 'Private Institution HRfeed Upload',
    tags: ['institutions'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hrfeed: Schema.optionalKey(
          Schema.instanceOf(File).annotate({
            description: 'You can find an example in the Hr Feed section',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
