import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConnectorTypeSchema } from '../components'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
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
      connectorTypes: Type.Optional(
        Type.Array(ConnectorTypeSchema, {
          minItems: 0,
          maxItems: 100,
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'The maximum number of items that should be returned in the result set. The default is 20.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '\\S+',
          maxLength: 2048,
          description: ' The pagination token for the next page of data. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
