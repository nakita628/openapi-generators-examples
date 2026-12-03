import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ActionIDsSchema } from '../components'

export const listSourceServerActionsHandler = new Hono().post(
  '/ListSourceServerActions',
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
      filters: Type.Optional(
        Type.Object(
          {
            actionIDs: Type.Optional(
              Type.Intersect([
                ActionIDsSchema,
                Type.Any({
                  description:
                    'Action IDs to filter source server post migration custom actions by.',
                }),
              ]),
            ),
          },
          { description: 'Source server post migration custom action filters.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            'Maximum amount of items to return when listing source server post migration custom actions.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description:
            'Next token to use when listing source server post migration custom actions.',
        }),
      ),
      sourceServerID: Type.String({
        pattern: '^s-[0-9a-zA-Z]{17}$',
        minLength: 19,
        maxLength: 19,
        description: 'Source server ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
