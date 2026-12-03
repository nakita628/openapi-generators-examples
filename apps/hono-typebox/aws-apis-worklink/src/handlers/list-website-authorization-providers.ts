import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listWebsiteAuthorizationProvidersHandler = new Hono().post(
  '/listWebsiteAuthorizationProviders',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      FleetArn: Type.String({
        minLength: 20,
        maxLength: 2048,
        description: 'The ARN of the fleet.',
      }),
      NextToken: Type.Optional(
        Type.String({
          pattern: '[\\w\\-]+',
          minLength: 1,
          maxLength: 4096,
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          description: 'The maximum number of results to be included in the next page.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
