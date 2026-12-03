import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PositionCoordinateValueSchema } from '../components'

export const positionsHandler = new Hono()
  .get(
    '/positions/:ResourceIdentifier#resourceType',
    tbValidator(
      'param',
      Type.Object({
        ResourceIdentifier: Type.String({
          pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')]),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ResourceIdentifier#resourceType',
    tbValidator(
      'param',
      Type.Object({
        ResourceIdentifier: Type.String({
          pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')]),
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
        Position: Type.Array(PositionCoordinateValueSchema, {
          description: 'The position information of the resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
