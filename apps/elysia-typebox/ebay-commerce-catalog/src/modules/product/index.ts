import { Elysia, t } from 'elysia'
import { AspectSchema, ImageSchema, ProductSchema } from '../../components/schemas'
import { ProductModel } from './model'

export const product = new Elysia()
  .model({ Aspect: AspectSchema, Image: ImageSchema, Product: ProductSchema })
  .get('/product/:epid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProductModel.getProductParams,
    headers: ProductModel.getProductHeaders,
    response: { 200: 'Product', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['product'],
      description:
        "This method retrieves details of the catalog product identified by the eBay product identifier (ePID) specified in the request. These details include the product's title and description, aspects and their values, associated images, applicable category IDs, and any recognized identifiers that apply to the product. <br /><br /> For a new listing, you can use the <b>search</b> method to identify candidate products on which to base the listing, then use the <b>getProduct</b> method to present the full details of those candidate products to the seller to make a a final selection.",
      operationId: 'getProduct',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
          ],
        },
      ],
    },
  })
