import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AcceleratorTypeNameSchema } from '../components'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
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
      locationType: Type.Union(
        [
          Type.Literal('region'),
          Type.Literal('availability-zone'),
          Type.Literal('availability-zone-id'),
        ],
        {
          description:
            ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        },
      ),
      acceleratorTypes: Type.Optional(
        Type.Array(AcceleratorTypeNameSchema, {
          minItems: 0,
          maxItems: 100,
          description: ' The list of accelerator types to describe. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
