import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AplicativosDeTVSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AplicativosDeTV = typeof AplicativosDeTVSchema.infer

export const BrandSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Brand = typeof BrandSchema.infer

export const Child1Schema = type({
  Children: type('string[]').describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Child1 = typeof Child1Schema.infer

export const ChildSchema = type({
  Children: type(Child1Schema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Child = typeof ChildSchema.infer

export const CategoriesTreeSchema = type({
  Children: type(ChildSchema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CategoriesTree = typeof CategoriesTreeSchema.infer

export const DeliverySlaPerType2Schema = type({
  'EstimatedTimeSpanToDelivery?': 'string',
  'Price?': 'number',
  'TypeName?': 'string',
})

export type DeliverySlaPerType2 = typeof DeliverySlaPerType2Schema.infer

export const Region2Schema = type(
  type({
    'CountryCode?': 'string',
    'CultureInfoName?': 'string',
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'IsPersisted?': 'boolean',
    'IsRemoved?': 'boolean',
    'Name?': 'string',
    'ZipCode?': 'string',
  }),
).or('null')

export type Region2 = typeof Region2Schema.infer

export const DeliverySlaSampleSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerType2Schema).array().describe(''),
  Region: Region2Schema,
})

export type DeliverySlaSample = typeof DeliverySlaSampleSchema.infer

export const DeliverySlaPerTypeSchema = type({
  EstimatedTimeSpanToDelivery: 'string',
  Price: 'number',
  TypeName: 'string',
})

export type DeliverySlaPerType = typeof DeliverySlaPerTypeSchema.infer

export const RegionSchema = type(
  type({
    CountryCode: 'string',
    CultureInfoName: 'string',
    Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    IsPersisted: 'boolean',
    IsRemoved: 'boolean',
    Name: 'string',
    ZipCode: 'string',
  }),
).or('null')

export type Region = typeof RegionSchema.infer

export const GeneratedObjectSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerTypeSchema).array().describe(''),
  Region: RegionSchema,
})

export type GeneratedObject = typeof GeneratedObjectSchema.infer

export const InstallmentSchema = type({
  InterestRate: 'number',
  Name: 'string',
  NumberOfInstallments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  PaymentSystemGroupName: 'string',
  PaymentSystemName: 'string',
  TotalValuePlusInterestRate: 'number',
  Value: 'number',
})

export type Installment = typeof InstallmentSchema.infer

export const CommertialOfferSchema = type({
  AvailableQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  BuyTogether: type('string[]').describe(''),
  CacheVersionUsedToCallCheckout: 'string',
  DeliverySlaSamples: type(DeliverySlaSampleSchema).array().describe(''),
  DeliverySlaSamplesPerRegion: type({ '[string]': GeneratedObjectSchema }),
  DiscountHighLight: type('string[]').describe(''),
  GetInfoErrorMessage: 'string | null',
  GiftSkuIds: type('string[]').describe(''),
  Installments: type(InstallmentSchema).array().describe(''),
  ListPrice: 'number',
  Price: 'number',
  PriceValidUntil: 'string',
  Tax: 'number',
  Teasers: type('string[]').describe(''),
})

export type CommertialOffer = typeof CommertialOfferSchema.infer

export const DepartmentSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Department = typeof DepartmentSchema.infer

export const ImageSchema = type({
  imageId: 'string',
  imageLabel: 'string',
  imageTag: 'string',
  imageText: 'string | null',
  imageUrl: 'string',
})

export type Image = typeof ImageSchema.infer

export const ReferenceIdSchema = type({ Key: 'string', Value: 'string' })

export type ReferenceId = typeof ReferenceIdSchema.infer

export const SellerSchema = type({
  addToCartLink: 'string',
  commertialOffer: CommertialOfferSchema,
  sellerDefault: 'boolean',
  sellerId: 'string',
  sellerName: 'string',
})

export type Seller = typeof SellerSchema.infer

export const ItemSchema = type({
  'COR?': type('string[]').describe(''),
  'TAMANHO?': type('string[]').describe(''),
  complementName: 'string',
  ean: 'string',
  images: type(ImageSchema).array().describe(''),
  itemId: 'string',
  measurementUnit: 'string',
  name: 'string',
  nameComplete: 'string',
  'referenceId?': type(ReferenceIdSchema).array().describe(''),
  sellers: type(SellerSchema).array().describe(''),
  unitMultiplier: 'number',
  'variations?': type('string[]').describe(''),
})

export type Item = typeof ItemSchema.infer

export const ExampleSchema = type({
  brand: 'string',
  categories: type('string[]').describe(''),
  description: 'string | null',
  items: type(ItemSchema).array().describe(''),
  link: 'string',
  linkText: 'string',
  productId: 'string',
  productName: 'string',
  productReference: 'string',
})

export type Example = typeof ExampleSchema.infer

export const ResoluOSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ResoluO = typeof ResoluOSchema.infer

export const TamanhoDaTelaSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TamanhoDaTela = typeof TamanhoDaTelaSchema.infer

export const SpecificationFiltersSchema = type({
  'Aplicativos de TV': type(AplicativosDeTVSchema).array().describe(''),
  Resolução: type(ResoluOSchema).array().describe(''),
  'Tamanho da Tela': type(TamanhoDaTelaSchema).array().describe(''),
})

export type SpecificationFilters = typeof SpecificationFiltersSchema.infer

export const Example2Schema = type({
  Brands: type(BrandSchema).array().describe(''),
  CategoriesTrees: type(CategoriesTreeSchema).array().describe(''),
  Departments: type(DepartmentSchema).array().describe(''),
  SpecificationFilters: SpecificationFiltersSchema,
})

export type Example2 = typeof Example2Schema.infer

export const ItemsReturnedSchema = type({
  criteria: 'string | null',
  href: 'string',
  name: 'string',
  thumb: 'string',
})

export type ItemsReturned = typeof ItemsReturnedSchema.infer

export const Example3Schema = type({
  itemsReturned: type(ItemsReturnedSchema).array().describe(''),
})

export type Example3 = typeof Example3Schema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCatalogSystemPubFacetsCategoryCategoryIdHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string' })['~standard'] },
  query: { '~standard': type({ '_from?': 'string', '_to?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        Id: type('number.integer').describe("Category's facet ID."),
        Name: type('string').describe("Category's facet name."),
      }).describe("Object with name and ID of the category's facet."),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPubFacetsSearchTermHandler = defineHandler({
  param: { '~standard': type({ term: 'string' })['~standard'] },
  query: {
    '~standard': type({ map: 'string', '_from?': 'string', '_to?': 'string' })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type({
      Brands: type(
        type({
          Link: type('string').describe('Link of the facet.'),
          LinkEncoded: type('string').describe('Enconded link of the facet.'),
          Map: type('string').describe('Mapping of the facet.'),
          Name: type('string').describe('Brand name.'),
          Position: type('number.integer | null').describe('Position of the facet.'),
          Quantity: type('number.integer').describe('Quantity of facets.'),
          Value: type('string').describe('Value of the facet.'),
        }),
      )
        .array()
        .describe('Array of general information about the brands.'),
      CategoriesTrees: type(
        type({
          Children: type(
            type({
              Children: type('unknown[]').describe('Category children.'),
              Id: type('number.integer').describe('Category ID.'),
              Link: type('string').describe('Link of the facet.'),
              LinkEncoded: type('string').describe('Encoded link of the facet.'),
              Map: type('string').describe('Mapping of the facet.'),
              Name: type('string').describe('Category name.'),
              Position: type('number.integer | null').describe('Position of the facet.'),
              Quantity: type('number.integer').describe('Quantity of the facets.'),
              Value: type('string').describe('Value of the facet.'),
            }),
          )
            .array()
            .describe('Category children.'),
          Id: type('number.integer').describe('Category ID.'),
          Link: type('string').describe('Link of the facet.'),
          LinkEncoded: type('string').describe('Encoded link of the facet.'),
          Map: type('string').describe('Mapping of the facet.'),
          Name: type('string').describe('Category name.'),
          Position: type('number.integer | null').describe('Position of the facet.'),
          Quantity: type('number.integer').describe('Quantity of the facets.'),
          Value: type('string').describe('Value of the facet.'),
        }),
      )
        .array()
        .describe('Array of the category tree.'),
      Departments: type(
        type({
          Link: type('string').describe('Link of the facet.'),
          LinkEncoded: type('string').describe('Encoded link of the facet.'),
          Map: type('string').describe('Mapping of the facet.'),
          Name: type('string').describe('Category name.'),
          Position: type('number.integer | null').describe('Position of the facets.'),
          Quantity: type('number.integer').describe('Quantity of facets.'),
          Value: type('string').describe('Value of the facet.'),
        }),
      )
        .array()
        .describe('Array of general information about the categories.'),
      PriceRanges: type('unknown[]').describe(
        'Array with general information of the price ranges.',
      ),
      SpecificationFilters: type({}).describe('Object with general information of specifications.'),
      Summary: type({
        Brands: type({
          DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
          TotalItems: type('number.integer').describe('Quantity of total items.'),
        }).describe("Brands' quantity of displayed and total items."),
        CategoriesTrees: type({
          DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
          TotalItems: type('number.integer').describe('Quantity of total items.'),
        }).describe("Category tree's quantity of displayed and total items."),
        Departments: type({
          DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
          TotalItems: type('number.integer').describe('Quantity of total items.'),
        }).describe("Departments' quantity of displayed and total items."),
        PriceRanges: type({
          DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
          TotalItems: type('number.integer').describe('Quantity of total items.'),
        }).describe("Price ranges' quantity of displayed and total items."),
        SpecificationFilters: type({}).describe(
          "Specification filters' quantity of displayed and total items.",
        ),
      }).describe('Summary of the facets.'),
    })['~standard'],
  },
})

export const getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  },
)

export const getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdHandler =
  defineHandler({
    param: { '~standard': type({ productId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    response: {
      '~standard': type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array()['~standard'],
    },
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdHandler =
  defineHandler({
    param: { '~standard': type({ productId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    response: {
      '~standard': type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array()['~standard'],
    },
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    response: {
      '~standard': type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array()['~standard'],
    },
  })

export const getApiCatalogSystemPubProductsOffersProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        EanId: type('string').describe(
          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
        ),
        IsActive: type('boolean').describe('If the SKU is active or not.'),
        LastModified: type('string').describe('Time that the offer was last modified.'),
        MainImage: type({
          ImageId: type('string').describe(
            'Unique identifier of the association of the Image to the SKU.',
          ),
          ImageLabel: type('string | null').describe('Image Label.'),
          ImagePath: type('string').describe('Image file path.'),
          ImageTag: type('string').describe('Image HTML tag.'),
          ImageText: type('string | null').describe('General text of the image.'),
          IsMain: type('boolean').describe('If the image is the main image of the SKU or not.'),
          IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
          LastModified: type('string').describe('Time that the image was last modified.'),
        }).describe('General information of the main image of the SKU.'),
        Name: type('string').describe('SKU name.'),
        NameComplete: type('string').describe('SKU complete name.'),
        Offers: type(
          type({
            AvailableSalesChannels: type('string | null').describe(
              'Trade policy that the SKU in contained.',
            ),
            OffersPerSalesChannel: type(
              type({
                AvailableQuantity: type('number.integer').describe('SKU available quantity.'),
                IsAvailable: type('boolean').describe('If the SKU is available or not.'),
                ListPrice: type('number').describe('SKU list price.'),
                Price: type('number').describe('SKU price.'),
                PriceWithoutDiscount: type('number').describe('SKU precie without discount.'),
                SaleChannel: type('number.integer').describe('SKU trade policy.'),
              }),
            )
              .array()
              .describe('Offers per trade policy.'),
            SellerId: type('string').describe('Seller ID.'),
            SellerSkuId: type('string').describe(
              'ID of the association of the SKU with the seller.',
            ),
          }),
        )
          .array()
          .describe('AKA Commertial Condition.'),
        ProductId: type('string').describe('Product ID.'),
        RefId: type('string').describe(
          'Unique reference code used internally for organizational purposes.',
        ),
        SkuId: type('string').describe('SKU ID.'),
      }),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string', skuId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        EanId: type('string').describe(
          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
        ),
        IsActive: type('boolean').describe('If the SKU is active or not.'),
        LastModified: type('string').describe('Time that the offer was last modified.'),
        MainImage: type({
          ImageId: type('string').describe(
            'Unique identifier of the association of the Image to the SKU.',
          ),
          ImageLabel: type('string | null').describe('Image Label.'),
          ImagePath: type('string').describe('Image file path.'),
          ImageTag: type('string').describe('Image HTML tag.'),
          ImageText: type('string | null').describe('General text of the image.'),
          IsMain: type('boolean').describe('If the image is the main image of the SKU or not.'),
          IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
          LastModified: type('string').describe('Time that the image was last modified.'),
        }).describe('General information of the main image of the SKU.'),
        Name: type('string').describe('SKU name.'),
        NameComplete: type('string').describe('SKU complete name.'),
        Offers: type(
          type({
            AvailableSalesChannels: type('string | null').describe(
              'Trade policy that the SKU in contained.',
            ),
            OffersPerSalesChannel: type(
              type({
                AvailableQuantity: type('number.integer').describe('SKU available quantity.'),
                IsAvailable: type('boolean').describe('If the SKU is available or not.'),
                ListPrice: type('number').describe('SKU list price.'),
                Price: type('number').describe('SKU price.'),
                PriceWithoutDiscount: type('number').describe('SKU precie without discount.'),
                SaleChannel: type('number.integer').describe('SKU trade policy.'),
              }),
            )
              .array()
              .describe('Offers per trade policy.'),
            SellerId: type('string').describe('Seller ID.'),
            SellerSkuId: type('string').describe(
              'ID of the association of the SKU with the seller.',
            ),
          }),
        )
          .array()
          .describe('AKA Commertial Condition.'),
        ProductId: type('string').describe('Product ID.'),
        RefId: type('string').describe(
          'Unique reference code used internally for organizational purposes.',
        ),
        SkuId: type('string').describe('SKU ID.'),
      }),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPubProductsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '_from?': 'string',
      '_to?': 'string',
      'ft?': 'string',
      'fq?': 'string',
      'O?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        allSpecifications: type(type('string').describe('Product specification.'))
          .array()
          .describe("Array of the product's specifications."),
        allSpecificationsGroups: type(type('string').describe('Product specification group'))
          .array()
          .describe("Array of the product's specifications groups."),
        brand: type('string').describe('Brand name.'),
        brandId: type('number.integer').describe('Product brand ID.'),
        brandImageUrl: type('string').describe("Product's brand image URL."),
        categories: type('unknown[]').describe("Array of the product's categories URLs."),
        categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
        categoryId: type('string').describe('Product category ID.'),
        clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
        description: type('string | null').describe(
          'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
        ),
        items: type(
          type({
            Videos: type('unknown[]').describe('Videos.'),
            complementName: type('string').describe('SKU complement name.'),
            ean: type('string').describe(
              'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
            ),
            estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
            images: type(
              type({
                imageId: type('string').describe('Image ID.'),
                imageLabel: type('string').describe('Image label.'),
                imageLastModified: type('string').describe(
                  'Date and time of the last update of the image.',
                ),
                imageTag: type('string').describe('Image tag.'),
                imageText: type('string | null').describe('Image text.'),
                imageUrl: type('string').describe('Image URL.'),
              }),
            )
              .array()
              .describe('Array of information about the SKU image.'),
            isKit: type('boolean').describe('If the SKU is part of a kit.'),
            itemId: type('string').describe('SKU ID.'),
            kitItems: type(
              type({
                amount: type('number.integer').describe('Amount of the SKU component in the kit.'),
                itemId: type('string').describe('SKU kit component ID.'),
              }),
            )
              .array()
              .describe('Array with information of SKUs components from a Kit.'),
            measurementUnit: type('string').describe(
              "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
            ),
            modalType: type('string | null').describe('Modal Type.'),
            name: type('string').describe('SKU name.'),
            nameComplete: type('string').describe('SKU complete name.'),
            referenceId: type(
              type({
                Key: type('string').describe('Reference Code.'),
                Value: type('string').describe(
                  'Unique reference code used internally for organizational purposes.',
                ),
              }),
            )
              .array()
              .describe('Reference code ID.'),
            sellers: type(
              type({
                addToCartLink: type('string').describe('URL to add the product to the cart.'),
                commertialOffer: type({
                  AvailableQuantity: type('number.integer').describe(
                    'Use the `IsAvailable` field instead.',
                  ),
                  BuyTogether: type('unknown[]').describe(
                    'Array of other products that can be bought together with the product in question.',
                  ),
                  CacheVersionUsedToCallCheckout: type('string').describe(
                    'Cache version used to call checkout.',
                  ),
                  DeliverySlaSamples: type(
                    type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }),
                  )
                    .array()
                    .describe('Delivery SLA samples.'),
                  DeliverySlaSamplesPerRegion: type({
                    '0?': type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }).describe('Delivery SLA ID.'),
                  }).describe('Delivery SLA samples per region.'),
                  DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                  GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                  GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                  Installments: type(
                    type({
                      InterestRate: type('number').describe('Interest rate of the installment.'),
                      Name: type('string').describe('Name of the installment.'),
                      NumberOfInstallments: type('number.integer').describe(
                        'Number of the installment.',
                      ),
                      PaymentSystemGroupName: type('string').describe(
                        'Payment system group name of the installment.',
                      ),
                      PaymentSystemName: type('string').describe(
                        'Payment system name of the installment.',
                      ),
                      TotalValuePlusInterestRate: type('number').describe(
                        'Total value plus interest rate of the installment.',
                      ),
                      Value: type('number').describe('Value of the installment.'),
                    }),
                  )
                    .array()
                    .describe('Installments options.'),
                  IsAvailable: type('boolean').describe('If the product is available or not.'),
                  ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                  ListPrice: type('number').describe('List price of the product.'),
                  PaymentOptions: type({
                    availableAccounts: type('unknown[]').describe('Available accounts.'),
                    availableTokens: type('unknown[]').describe('Available tokens.'),
                    giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                    giftCards: type('unknown[]').describe('GiftCards.'),
                    installmentOptions: type(
                      type({
                        bin: type('string | null').describe('Bin.'),
                        installments: type(
                          type({
                            count: type('number.integer').describe('Count.'),
                            hasInterestRate: type('boolean').describe('Has interest rate.'),
                            interestRate: type('number.integer').describe('Interest rate.'),
                            sellerMerchantInstallments: type(
                              type({
                                count: type('number.integer').describe('Count.'),
                                hasInterestRate: type('boolean').describe('Has interest rate.'),
                                id: type('string').describe('ID.'),
                                interestRate: type('number.integer').describe('Interest rate.'),
                                total: type('number.integer').describe('Total.'),
                                value: type('number.integer').describe('Value.'),
                              }),
                            )
                              .array()
                              .describe('Seller merchant installments.'),
                            total: type('number.integer').describe('Total.'),
                            value: type('number.integer').describe('Value.'),
                          }),
                        )
                          .array()
                          .describe('Installments.'),
                        paymentGroupName: type('string').describe('Payment group name.'),
                        paymentName: type('string').describe('Payment name.'),
                        paymentSystem: type('string').describe('Payment system.'),
                        value: type('number.integer').describe('Value.'),
                      }),
                    )
                      .array()
                      .describe('installment options.'),
                    paymentSystems: type(
                      type({
                        availablePayments: type('string | null').describe('Available payments.'),
                        description: type('string | null').describe('Description.'),
                        dueDate: type('string').describe('Due date.'),
                        groupName: type('string').describe('Group name.'),
                        id: type('number.integer').describe('ID.'),
                        isCustom: type('boolean').describe('If is custom or not.'),
                        name: type('string').describe('Name.'),
                        requiresAuthentication: type('boolean').describe(
                          'If requires authentication.',
                        ),
                        requiresDocument: type('boolean').describe('If requires document or not.'),
                        stringId: type('string').describe('String ID.'),
                        template: type('string').describe('Template.'),
                        validator: type('string | null').describe('Validator.'),
                      }),
                    )
                      .array()
                      .describe('Payment systems.'),
                    payments: type('unknown[]').describe('Payments.'),
                  }).describe('Payment options.'),
                  Price: type('number').describe('Price of the product.'),
                  PriceValidUntil: type('string').describe(
                    'Price of the product valid until a certain date.',
                  ),
                  PriceWithoutDiscount: type('number').describe(
                    'Price of the product without discount.',
                  ),
                  RewardValue: type('number').describe('Reward value of the product.'),
                  SaleChannel: type('number.integer').describe(
                    'Trade policy which the product is contained.',
                  ),
                  Tax: type('number').describe('Tax of the product.'),
                  Teasers: type('unknown[]').describe('Teasers.'),
                }).describe('AKA Commertial Condition.'),
                sellerDefault: type('boolean').describe('If the seller is default or not.'),
                sellerId: type('string').describe('SKU seller ID.'),
                sellerName: type('string').describe('SKU seller name.'),
              }),
            )
              .array()
              .describe('Array of SKU sellers.'),
            unitMultiplier: type('number').describe(
              'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
            ),
          }),
        )
          .array()
          .describe('Array containing the product SKU general information.'),
        link: type('string').describe('Product URL.'),
        linkText: type('string').describe('Product URL.'),
        metaTagDescription: type('string').describe(
          "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
        ),
        productClusters: type({}).describe("Product clusters' IDs and names."),
        productId: type('string').describe('Product unique identifier.'),
        productName: type('string').describe('Product name.'),
        productReference: type('string').describe('Product reference.'),
        productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
        productTitle: type('string').describe(
          'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
        ),
        releaseDate: type('string').describe('Product release date.'),
        searchableClusters: type({}).describe('Searchable clusters IDs and names'),
        Percentuals: 'unknown',
        Percentual: 'unknown',
        Total: 'unknown',
        'Teste de Api': 'unknown',
        Ale: 'unknown',
        'Teste da Api2': 'unknown',
        Alcool: 'unknown',
      }),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPubProductsSearchProductTextLinkPHandler = defineHandler({
  param: { '~standard': type({ 'product-text-link': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        allSpecifications: type(type('string').describe('Product specification.'))
          .array()
          .describe("Array of the product's specifications."),
        allSpecificationsGroups: type(type('string').describe('Product specification group'))
          .array()
          .describe("Array of the product's specifications groups."),
        brand: type('string').describe('Brand name.'),
        brandId: type('number.integer').describe('Product brand ID.'),
        brandImageUrl: type('string').describe("Product's brand image URL."),
        categories: type('unknown[]').describe("Array of the product's categories URLs."),
        categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
        categoryId: type('string').describe('Product category ID.'),
        clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
        description: type('string | null').describe(
          'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
        ),
        items: type(
          type({
            Videos: type('unknown[]').describe('Videos.'),
            complementName: type('string').describe('SKU complement name.'),
            ean: type('string').describe(
              'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
            ),
            estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
            images: type(
              type({
                imageId: type('string').describe('Image ID.'),
                imageLabel: type('string').describe('Image label.'),
                imageLastModified: type('string').describe(
                  'Date and time of the last update of the image.',
                ),
                imageTag: type('string').describe('Image tag.'),
                imageText: type('string | null').describe('Image text.'),
                imageUrl: type('string').describe('Image URL.'),
              }),
            )
              .array()
              .describe('Array of information about the SKU image.'),
            isKit: type('boolean').describe('If the SKU is part of a kit.'),
            itemId: type('string').describe('SKU ID.'),
            kitItems: type(
              type({
                amount: type('number.integer').describe('Amount of the SKU component in the kit.'),
                itemId: type('string').describe('SKU kit component ID.'),
              }),
            )
              .array()
              .describe('Array with information of SKUs components from a Kit.'),
            measurementUnit: type('string').describe(
              "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
            ),
            modalType: type('string | null').describe('Modal Type.'),
            name: type('string').describe('SKU name.'),
            nameComplete: type('string').describe('SKU complete name.'),
            referenceId: type(
              type({
                Key: type('string').describe('Reference Code.'),
                Value: type('string').describe(
                  'Unique reference code used internally for organizational purposes.',
                ),
              }),
            )
              .array()
              .describe('Reference code ID.'),
            sellers: type(
              type({
                addToCartLink: type('string').describe('URL to add the product to the cart.'),
                commertialOffer: type({
                  AvailableQuantity: type('number.integer').describe(
                    'Use the `IsAvailable` field instead.',
                  ),
                  BuyTogether: type('unknown[]').describe(
                    'Array of other products that can be bought together with the product in question.',
                  ),
                  CacheVersionUsedToCallCheckout: type('string').describe(
                    'Cache version used to call checkout.',
                  ),
                  DeliverySlaSamples: type(
                    type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }),
                  )
                    .array()
                    .describe('Delivery SLA samples.'),
                  DeliverySlaSamplesPerRegion: type({
                    '0?': type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }).describe('Delivery SLA ID.'),
                  }).describe('Delivery SLA samples per region.'),
                  DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                  GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                  GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                  Installments: type(
                    type({
                      InterestRate: type('number').describe('Interest rate of the installment.'),
                      Name: type('string').describe('Name of the installment.'),
                      NumberOfInstallments: type('number.integer').describe(
                        'Number of the installment.',
                      ),
                      PaymentSystemGroupName: type('string').describe(
                        'Payment system group name of the installment.',
                      ),
                      PaymentSystemName: type('string').describe(
                        'Payment system name of the installment.',
                      ),
                      TotalValuePlusInterestRate: type('number').describe(
                        'Total value plus interest rate of the installment.',
                      ),
                      Value: type('number').describe('Value of the installment.'),
                    }),
                  )
                    .array()
                    .describe('Installments options.'),
                  IsAvailable: type('boolean').describe('If the product is available or not.'),
                  ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                  ListPrice: type('number').describe('List price of the product.'),
                  PaymentOptions: type({
                    availableAccounts: type('unknown[]').describe('Available accounts.'),
                    availableTokens: type('unknown[]').describe('Available tokens.'),
                    giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                    giftCards: type('unknown[]').describe('GiftCards.'),
                    installmentOptions: type(
                      type({
                        bin: type('string | null').describe('Bin.'),
                        installments: type(
                          type({
                            count: type('number.integer').describe('Count.'),
                            hasInterestRate: type('boolean').describe('Has interest rate.'),
                            interestRate: type('number.integer').describe('Interest rate.'),
                            sellerMerchantInstallments: type(
                              type({
                                count: type('number.integer').describe('Count.'),
                                hasInterestRate: type('boolean').describe('Has interest rate.'),
                                id: type('string').describe('ID.'),
                                interestRate: type('number.integer').describe('Interest rate.'),
                                total: type('number.integer').describe('Total.'),
                                value: type('number.integer').describe('Value.'),
                              }),
                            )
                              .array()
                              .describe('Seller merchant installments.'),
                            total: type('number.integer').describe('Total.'),
                            value: type('number.integer').describe('Value.'),
                          }),
                        )
                          .array()
                          .describe('Installments.'),
                        paymentGroupName: type('string').describe('Payment group name.'),
                        paymentName: type('string').describe('Payment name.'),
                        paymentSystem: type('string').describe('Payment system.'),
                        value: type('number.integer').describe('Value.'),
                      }),
                    )
                      .array()
                      .describe('installment options.'),
                    paymentSystems: type(
                      type({
                        availablePayments: type('string | null').describe('Available payments.'),
                        description: type('string | null').describe('Description.'),
                        dueDate: type('string').describe('Due date.'),
                        groupName: type('string').describe('Group name.'),
                        id: type('number.integer').describe('ID.'),
                        isCustom: type('boolean').describe('If is custom or not.'),
                        name: type('string').describe('Name.'),
                        requiresAuthentication: type('boolean').describe(
                          'If requires authentication.',
                        ),
                        requiresDocument: type('boolean').describe('If requires document or not.'),
                        stringId: type('string').describe('String ID.'),
                        template: type('string').describe('Template.'),
                        validator: type('string | null').describe('Validator.'),
                      }),
                    )
                      .array()
                      .describe('Payment systems.'),
                    payments: type('unknown[]').describe('Payments.'),
                  }).describe('Payment options.'),
                  Price: type('number').describe('Price of the product.'),
                  PriceValidUntil: type('string').describe(
                    'Price of the product valid until a certain date.',
                  ),
                  PriceWithoutDiscount: type('number').describe(
                    'Price of the product without discount.',
                  ),
                  RewardValue: type('number').describe('Reward value of the product.'),
                  SaleChannel: type('number.integer').describe(
                    'Trade policy which the product is contained.',
                  ),
                  Tax: type('number').describe('Tax of the product.'),
                  Teasers: type('unknown[]').describe('Teasers.'),
                }).describe('AKA Commertial Condition.'),
                sellerDefault: type('boolean').describe('If the seller is default or not.'),
                sellerId: type('string').describe('SKU seller ID.'),
                sellerName: type('string').describe('SKU seller name.'),
              }),
            )
              .array()
              .describe('Array of SKU sellers.'),
            unitMultiplier: type('number').describe(
              'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
            ),
          }),
        )
          .array()
          .describe('Array containing the product SKU general information.'),
        link: type('string').describe('Product URL.'),
        linkText: type('string').describe('Product URL.'),
        metaTagDescription: type('string').describe(
          "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
        ),
        productClusters: type({}).describe("Product clusters' IDs and names."),
        productId: type('string').describe('Product unique identifier.'),
        productName: type('string').describe('Product name.'),
        productReference: type('string').describe('Product reference.'),
        productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
        productTitle: type('string').describe(
          'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
        ),
        releaseDate: type('string').describe('Product release date.'),
        searchableClusters: type({}).describe('Searchable clusters IDs and names'),
        Percentuals: 'unknown',
        Percentual: 'unknown',
        Total: 'unknown',
        'Teste de Api': 'unknown',
        Ale: 'unknown',
        'Teste da Api2': 'unknown',
        Alcool: 'unknown',
      }),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPubProductsSearchSearchHandler = defineHandler({
  param: { '~standard': type({ search: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        allSpecifications: type(type('string').describe('Product specification.'))
          .array()
          .describe("Array of the product's specifications."),
        allSpecificationsGroups: type(type('string').describe('Product specification group'))
          .array()
          .describe("Array of the product's specifications groups."),
        brand: type('string').describe('Brand name.'),
        brandId: type('number.integer').describe('Product brand ID.'),
        brandImageUrl: type('string').describe("Product's brand image URL."),
        categories: type('unknown[]').describe("Array of the product's categories URLs."),
        categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
        categoryId: type('string').describe('Product category ID.'),
        clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
        description: type('string | null').describe(
          'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
        ),
        items: type(
          type({
            Videos: type('unknown[]').describe('Videos.'),
            complementName: type('string').describe('SKU complement name.'),
            ean: type('string').describe(
              'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
            ),
            estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
            images: type(
              type({
                imageId: type('string').describe('Image ID.'),
                imageLabel: type('string').describe('Image label.'),
                imageLastModified: type('string').describe(
                  'Date and time of the last update of the image.',
                ),
                imageTag: type('string').describe('Image tag.'),
                imageText: type('string | null').describe('Image text.'),
                imageUrl: type('string').describe('Image URL.'),
              }),
            )
              .array()
              .describe('Array of information about the SKU image.'),
            isKit: type('boolean').describe('If the SKU is part of a kit.'),
            itemId: type('string').describe('SKU ID.'),
            kitItems: type(
              type({
                amount: type('number.integer').describe('Amount of the SKU component in the kit.'),
                itemId: type('string').describe('SKU kit component ID.'),
              }),
            )
              .array()
              .describe('Array with information of SKUs components from a Kit.'),
            measurementUnit: type('string').describe(
              "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
            ),
            modalType: type('string | null').describe('Modal Type.'),
            name: type('string').describe('SKU name.'),
            nameComplete: type('string').describe('SKU complete name.'),
            referenceId: type(
              type({
                Key: type('string').describe('Reference Code.'),
                Value: type('string').describe(
                  'Unique reference code used internally for organizational purposes.',
                ),
              }),
            )
              .array()
              .describe('Reference code ID.'),
            sellers: type(
              type({
                addToCartLink: type('string').describe('URL to add the product to the cart.'),
                commertialOffer: type({
                  AvailableQuantity: type('number.integer').describe(
                    'Use the `IsAvailable` field instead.',
                  ),
                  BuyTogether: type('unknown[]').describe(
                    'Array of other products that can be bought together with the product in question.',
                  ),
                  CacheVersionUsedToCallCheckout: type('string').describe(
                    'Cache version used to call checkout.',
                  ),
                  DeliverySlaSamples: type(
                    type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }),
                  )
                    .array()
                    .describe('Delivery SLA samples.'),
                  DeliverySlaSamplesPerRegion: type({
                    '0?': type({
                      DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                      Region: type('string | null').describe('Region.'),
                    }).describe('Delivery SLA ID.'),
                  }).describe('Delivery SLA samples per region.'),
                  DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                  GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                  GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                  Installments: type(
                    type({
                      InterestRate: type('number').describe('Interest rate of the installment.'),
                      Name: type('string').describe('Name of the installment.'),
                      NumberOfInstallments: type('number.integer').describe(
                        'Number of the installment.',
                      ),
                      PaymentSystemGroupName: type('string').describe(
                        'Payment system group name of the installment.',
                      ),
                      PaymentSystemName: type('string').describe(
                        'Payment system name of the installment.',
                      ),
                      TotalValuePlusInterestRate: type('number').describe(
                        'Total value plus interest rate of the installment.',
                      ),
                      Value: type('number').describe('Value of the installment.'),
                    }),
                  )
                    .array()
                    .describe('Installments options.'),
                  IsAvailable: type('boolean').describe('If the product is available or not.'),
                  ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                  ListPrice: type('number').describe('List price of the product.'),
                  PaymentOptions: type({
                    availableAccounts: type('unknown[]').describe('Available accounts.'),
                    availableTokens: type('unknown[]').describe('Available tokens.'),
                    giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                    giftCards: type('unknown[]').describe('GiftCards.'),
                    installmentOptions: type(
                      type({
                        bin: type('string | null').describe('Bin.'),
                        installments: type(
                          type({
                            count: type('number.integer').describe('Count.'),
                            hasInterestRate: type('boolean').describe('Has interest rate.'),
                            interestRate: type('number.integer').describe('Interest rate.'),
                            sellerMerchantInstallments: type(
                              type({
                                count: type('number.integer').describe('Count.'),
                                hasInterestRate: type('boolean').describe('Has interest rate.'),
                                id: type('string').describe('ID.'),
                                interestRate: type('number.integer').describe('Interest rate.'),
                                total: type('number.integer').describe('Total.'),
                                value: type('number.integer').describe('Value.'),
                              }),
                            )
                              .array()
                              .describe('Seller merchant installments.'),
                            total: type('number.integer').describe('Total.'),
                            value: type('number.integer').describe('Value.'),
                          }),
                        )
                          .array()
                          .describe('Installments.'),
                        paymentGroupName: type('string').describe('Payment group name.'),
                        paymentName: type('string').describe('Payment name.'),
                        paymentSystem: type('string').describe('Payment system.'),
                        value: type('number.integer').describe('Value.'),
                      }),
                    )
                      .array()
                      .describe('installment options.'),
                    paymentSystems: type(
                      type({
                        availablePayments: type('string | null').describe('Available payments.'),
                        description: type('string | null').describe('Description.'),
                        dueDate: type('string').describe('Due date.'),
                        groupName: type('string').describe('Group name.'),
                        id: type('number.integer').describe('ID.'),
                        isCustom: type('boolean').describe('If is custom or not.'),
                        name: type('string').describe('Name.'),
                        requiresAuthentication: type('boolean').describe(
                          'If requires authentication.',
                        ),
                        requiresDocument: type('boolean').describe('If requires document or not.'),
                        stringId: type('string').describe('String ID.'),
                        template: type('string').describe('Template.'),
                        validator: type('string | null').describe('Validator.'),
                      }),
                    )
                      .array()
                      .describe('Payment systems.'),
                    payments: type('unknown[]').describe('Payments.'),
                  }).describe('Payment options.'),
                  Price: type('number').describe('Price of the product.'),
                  PriceValidUntil: type('string').describe(
                    'Price of the product valid until a certain date.',
                  ),
                  PriceWithoutDiscount: type('number').describe(
                    'Price of the product without discount.',
                  ),
                  RewardValue: type('number').describe('Reward value of the product.'),
                  SaleChannel: type('number.integer').describe(
                    'Trade policy which the product is contained.',
                  ),
                  Tax: type('number').describe('Tax of the product.'),
                  Teasers: type('unknown[]').describe('Teasers.'),
                }).describe('AKA Commertial Condition.'),
                sellerDefault: type('boolean').describe('If the seller is default or not.'),
                sellerId: type('string').describe('SKU seller ID.'),
                sellerName: type('string').describe('SKU seller name.'),
              }),
            )
              .array()
              .describe('Array of SKU sellers.'),
            unitMultiplier: type('number').describe(
              'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
            ),
          }),
        )
          .array()
          .describe('Array containing the product SKU general information.'),
        link: type('string').describe('Product URL.'),
        linkText: type('string').describe('Product URL.'),
        metaTagDescription: type('string').describe(
          "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
        ),
        productClusters: type({}).describe("Product clusters' IDs and names."),
        productId: type('string').describe('Product unique identifier.'),
        productName: type('string').describe('Product name.'),
        productReference: type('string').describe('Product reference.'),
        productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
        productTitle: type('string').describe(
          'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
        ),
        releaseDate: type('string').describe('Product release date.'),
        searchableClusters: type({}).describe('Searchable clusters IDs and names'),
        Percentuals: 'unknown',
        Percentual: 'unknown',
        Total: 'unknown',
        'Teste de Api': 'unknown',
        Ale: 'unknown',
        'Teste da Api2': 'unknown',
        Alcool: 'unknown',
      }),
    ).array()['~standard'],
  },
})

export const getBuscaautocompleteHandler = defineHandler({
  query: { '~standard': type({ productNameContains: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      itemsReturned: type(
        type({
          criteria: type('string | null').describe('Item criteria.'),
          href: type('string').describe('Item URL.'),
          items: type({
            'imageUrl?': type('string').describe('Product image URL.'),
            'itemId?': type('string').describe('Item ID.'),
            'name?': type('string').describe('Product name.'),
            'nameComplete?': type('string').describe('Complete product name.'),
            'productId?': type('string').describe('Product ID.'),
          }).describe('Array of products.'),
          name: type('string').describe('Item name.'),
          thumb: type('string').describe('Item thumbnail.'),
          thumbUrl: type('string | null').describe('Item thumbnail URL.'),
        }),
      )
        .array()
        .describe('Autocomplete returned items.'),
    }).describe('The root schema comprises the entire JSON document.')['~standard'],
  },
})
