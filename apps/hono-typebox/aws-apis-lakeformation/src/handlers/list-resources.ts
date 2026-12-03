import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterConditionSchema } from '../components'

export const listResourcesHandler = new Hono().post(
  '/ListResources',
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
      FilterConditionList: Type.Optional(
        Type.Array(FilterConditionSchema, {
          minItems: 1,
          maxItems: 20,
          description:
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'The maximum number of resource results.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          description:
            'A continuation token, if this is not the first call to retrieve these resources.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
