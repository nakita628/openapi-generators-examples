import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScopeSchema } from '../components'

export const clientHandler = new Hono().post(
  '/client/register',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        clientName: Schema.String.annotate({ description: 'The friendly name of the client.' }),
        clientType: Schema.String.annotate({
          description:
            'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        }),
        scopes: Schema.optionalKey(
          Schema.Array(ScopeSchema).annotate({
            description:
              'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
