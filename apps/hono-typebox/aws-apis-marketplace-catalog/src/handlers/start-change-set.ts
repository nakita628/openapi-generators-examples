import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ChangeSchema, TagSchema } from '../components'

export const startChangeSetHandler = new Hono().post(
  '/StartChangeSet',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Catalog: Type.String({
        pattern: '^[a-zA-Z]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
      ChangeSet: Type.Array(ChangeSchema, {
        minItems: 1,
        maxItems: 20,
        description: 'Array of <code>change</code> object.',
      }),
      ChangeSetName: Type.Optional(
        Type.String({
          pattern: '^[\\w\\s+=.:@-]+$',
          minLength: 1,
          maxLength: 100,
          description:
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        }),
      ),
      ClientRequestToken: Type.Optional(
        Type.String({
          pattern: '^[!-~]+$',
          minLength: 1,
          maxLength: 64,
          description: 'A unique token to identify the request to ensure idempotency.',
        }),
      ),
      ChangeSetTags: Type.Optional(
        Type.Array(TagSchema, {
          minItems: 1,
          maxItems: 200,
          description:
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
