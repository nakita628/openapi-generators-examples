import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AcceleratorIdSchema, FilterSchema } from '../components'

export const describeAcceleratorsHandler = new Hono().post(
  '/describe-accelerators',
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
      acceleratorIds: Type.Optional(
        Type.Array(AcceleratorIdSchema, {
          minItems: 0,
          maxItems: 1000,
          description: ' The IDs of the accelerators to describe. ',
        }),
      ),
      filters: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 0,
          maxItems: 100,
          description:
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[A-Za-z0-9+/]+={0,2}$',
          minLength: 1,
          maxLength: 2048,
          description:
            ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
