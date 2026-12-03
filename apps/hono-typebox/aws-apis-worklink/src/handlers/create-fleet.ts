import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const createFleetHandler = new Hono().post(
  '/createFleet',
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
      FleetName: Type.String({
        pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,46}[a-z0-9])?$',
        minLength: 1,
        maxLength: 48,
        description: 'A unique name for the fleet.',
      }),
      DisplayName: Type.Optional(
        Type.String({ maxLength: 100, description: 'The fleet name to display.' }),
      ),
      OptimizeForEndUserLocation: Type.Optional(
        Type.Boolean({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
      ),
      Tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: ' The tags to add to the resource. A tag is a key-value pair.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
