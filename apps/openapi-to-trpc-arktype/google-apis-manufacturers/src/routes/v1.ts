import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CapacitySchema,
  CertificationSchema,
  CountSchema,
  DestinationStatusSchema,
  EmptySchema,
  FeatureDescriptionSchema,
  GrocerySchema,
  ImageSchema,
  IssueSchema,
  ListProductCertificationsResponseSchema,
  ListProductsResponseSchema,
  NutritionSchema,
  PriceSchema,
  ProductCertificationSchema,
  ProductDetailSchema,
  ProductSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(ProductCertificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'brand?': type('string').describe(
          "Required. This is the product's brand name. The brand is used to help identify your product.",
        ),
        'certification?': type(CertificationSchema)
          .array()
          .describe('Required. A list of certifications to link to the described product.'),
        'countryCode?': type('string[]').describe(
          'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
        ),
        'destinationStatuses?': type(DestinationStatusSchema)
          .array()
          .describe('Output only. The statuses of the destinations.'),
        'issues?': type(IssueSchema)
          .array()
          .describe('Output only. A server-generated list of issues associated with the product.'),
        'mpn?': type('string[]').describe(
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
        ),
        'productCode?': type('string[]').describe('Optional. Another name for GTIN.'),
        'productType?': type('string[]').describe(
          'Optional. These are your own product categorization system in your product data.',
        ),
        'title?': type('string').describe(
          'Required. This is to clearly identify the product you are certifying.',
        ),
      }),
    )
    .output(ProductCertificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductCertifications: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListProductCertificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'include?': type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        name: 'string',
        'include?': type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ParentProductsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        name: 'string',
        'additionalImageLink?': type(ImageSchema)
          .array()
          .describe(
            'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
          ),
        'ageGroup?': type('string').describe(
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
        ),
        'brand?': type('string').describe(
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
        ),
        'capacity?': CapacitySchema.describe(
          'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
        ),
        'color?': type('string').describe(
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
        ),
        'count?': CountSchema.describe(
          'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
        ),
        'description?': type('string').describe(
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
        ),
        'disclosureDate?': type('string').describe(
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
        ),
        'excludedDestination?': type('string[]').describe(
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
        'featureDescription?': type(FeatureDescriptionSchema)
          .array()
          .describe(
            'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
          ),
        'flavor?': type('string').describe(
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
        ),
        'format?': type('string').describe(
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
        ),
        'gender?': type('string').describe(
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
        ),
        'grocery?': GrocerySchema.describe(
          'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
        ),
        'gtin?': type('string[]').describe(
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
        ),
        'imageLink?': ImageSchema.describe(
          'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
        ),
        'includedDestination?': type('string[]').describe(
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
        'itemGroupId?': type('string').describe(
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
        ),
        'material?': type('string').describe(
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
        ),
        'mpn?': type('string').describe(
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
        ),
        'nutrition?': NutritionSchema.describe(
          'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
        ),
        'pattern?': type('string').describe(
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
        ),
        'productDetail?': type(ProductDetailSchema)
          .array()
          .describe(
            'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
          ),
        'productHighlight?': type('string[]').describe(
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
        ),
        'productLine?': type('string').describe(
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
        ),
        'productName?': type('string').describe(
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
        ),
        'productPageUrl?': type('string').describe(
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
        ),
        'productType?': type('string[]').describe(
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
        ),
        'releaseDate?': type('string').describe(
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
        ),
        'richProductContent?': type('string[]').describe(
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
        ),
        'scent?': type('string').describe(
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
        ),
        'size?': type('string').describe(
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
        ),
        'sizeSystem?': type('string').describe(
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
        ),
        'sizeType?': type('string[]').describe(
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
        ),
        'suggestedRetailPrice?': PriceSchema.describe(
          'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
        ),
        'targetClientId?': type('string').describe(
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
        ),
        'theme?': type('string').describe(
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
        ),
        'title?': type('string').describe(
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
        ),
        'videoLink?': type('string[]').describe(
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ParentProductsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
