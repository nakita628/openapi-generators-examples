import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PullDocResponseSchema } from '../components'

export const yourPullDocRequestApiPathHandler = new Hono().post(
  '/Your Pull DOC Request API Path',
  describeRoute({
    description:
      'The Pull Doc Request API has to be implemented by the issuers and will be consumed by Digital Locker system. This API will be invoked when the resident clicks on the URI displayed in the Issued documents section of DigLocker. The issuer API will by sending the certificate data. The certificate data should be sent in one of the two formats depending on the request send by Digital Locker:|- a. PDF document format b. XML format for machine readable metadata',
    operationId: 'Pull Doc',
    responses: {
      '200': {
        content: {
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(PullDocResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Pull Doc Request API.',
    tags: ['APIs'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.optionalKey(Schema.String),
        'x-digilocker-hmac': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
