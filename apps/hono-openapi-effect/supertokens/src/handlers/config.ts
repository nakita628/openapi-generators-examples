import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  StatusOKSchema,
  _400Response,
  _401Response,
  _404Response,
  _500Response,
} from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    tags: ['Core'],
    operationId: 'getConfig',
    description: 'Get path to the loaded config file\n',
    responses: {
      '200': {
        description: 'get api version',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    path: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['/usr/lib/supertokens/config.yaml'],
                      }),
                    ),
                  }),
                  Schema.Struct({ status: Schema.optionalKey(Schema.Literal('NOT_ALLOWED')) }),
                ]),
              ),
            ),
          },
        },
      },
      '400': _400Response,
      '401': _401Response,
      '404': _404Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [21307] })),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.optionalKey(Schema.String),
        'cdi-version': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
