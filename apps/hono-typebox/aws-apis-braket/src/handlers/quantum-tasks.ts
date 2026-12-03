import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SearchQuantumTasksFilterSchema } from '../components'

export const quantumTasksHandler = new Hono().post(
  '/quantum-tasks',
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
      filters: Type.Array(SearchQuantumTasksFilterSchema, {
        minItems: 0,
        maxItems: 10,
        description: 'Array of <code>SearchQuantumTasksFilter</code> objects.',
      }),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of results to return in the response.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
