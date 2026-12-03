import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateFleetMetadataHandler = new Hono().post(
  '/UpdateFleetMetadata',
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
      DisplayName: Type.Optional(
        Type.String({
          maxLength: 100,
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        }),
      ),
      OptimizeForEndUserLocation: Type.Optional(
        Type.Boolean({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
