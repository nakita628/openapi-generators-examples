import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const serviceGraphHandler = new Hono().post(
  '/ServiceGraph',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
      StartTime: Type.String({
        format: 'date-time',
        description: 'The start of the time frame for which to generate a graph.',
      }),
      EndTime: Type.String({
        format: 'date-time',
        description: 'The end of the timeframe for which to generate a graph.',
      }),
      GroupName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The name of a group based on which you want to generate a graph.',
        }),
      ),
      GroupARN: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 400,
          description:
            'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        }),
      ),
      NextToken: Type.Optional(Type.String({ description: 'Pagination token.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
