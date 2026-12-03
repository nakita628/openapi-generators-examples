import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listResponsePlansHandler = new Hono().post(
  '/listResponsePlans',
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
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'The maximum number of response plans per page.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2000,
          description: 'The pagination token to continue to the next page of results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
