import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PositionCoordinateValueSchema } from '../components'

export const positionsHandler = new Hono()
  .get(
    '/positions/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Position: v.pipe(
          v.array(PositionCoordinateValueSchema),
          v.description('The position information of the resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
