import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, UALookupResponseSchema } from '../components'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  describeRoute({
    deprecated: false,
    description:
      'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
    operationId: 'UALookup',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UALookupResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'UA Lookup',
    tags: ['Data Tools'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ua: Schema.String,
        'ua-version': Schema.optionalKey(Schema.String),
        'ua-platform': Schema.optionalKey(Schema.String),
        'ua-platform-version': Schema.optionalKey(Schema.String),
        'ua-mobile': Schema.optionalKey(Schema.String),
        'device-model': Schema.optionalKey(Schema.String),
        'device-brand': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
