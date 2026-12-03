import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  tbValidator(
    'query',
    Type.Object({
      PageSize: Type.Optional(Type.String()),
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
      NextToken: Type.Optional(
        Type.String({ description: 'A continuation token, if this is a continuation call.' }),
      ),
      PageSize: Type.Optional(
        Type.Integer({
          description:
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
        }),
      ),
      QueryId: Type.String({
        minLength: 36,
        maxLength: 36,
        description: 'The ID of the plan query operation.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
