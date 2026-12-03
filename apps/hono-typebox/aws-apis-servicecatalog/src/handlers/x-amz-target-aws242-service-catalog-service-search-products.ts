import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SearchProductsInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
  tbValidator(
    'query',
    Type.Object({
      PageSize: Type.Optional(Type.String()),
      PageToken: Type.Optional(Type.String()),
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
      'x-amz-target': Type.Literal('AWS242ServiceCatalogService.SearchProducts'),
    }),
  ),
  tbValidator('json', SearchProductsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
