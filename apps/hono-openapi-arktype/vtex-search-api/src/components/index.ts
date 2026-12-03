import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AplicativosDeTVSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AplicativosDeTV' })

export type AplicativosDeTV = typeof AplicativosDeTVSchema.infer

export const BrandSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Brand' })

export type Brand = typeof BrandSchema.infer

export const Child1Schema = type({
  Children: type('string[]').describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Child1' })

export type Child1 = typeof Child1Schema.infer

export const ChildSchema = type({
  Children: type(Child1Schema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Child' })

export type Child = typeof ChildSchema.infer

export const CategoriesTreeSchema = type({
  Children: type(ChildSchema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'CategoriesTree' })

export type CategoriesTree = typeof CategoriesTreeSchema.infer

export const DeliverySlaPerType2Schema = type({
  'EstimatedTimeSpanToDelivery?': 'string',
  'Price?': 'number',
  'TypeName?': 'string',
}).configure({ ref: 'DeliverySlaPerType2' })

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
)
  .or('null')
  .configure({ ref: 'Region2' })

export type Region2 = typeof Region2Schema.infer

export const DeliverySlaSampleSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerType2Schema).array().describe(''),
  Region: Region2Schema,
}).configure({ ref: 'DeliverySlaSample' })

export type DeliverySlaSample = typeof DeliverySlaSampleSchema.infer

export const DeliverySlaPerTypeSchema = type({
  EstimatedTimeSpanToDelivery: 'string',
  Price: 'number',
  TypeName: 'string',
}).configure({ ref: 'DeliverySlaPerType' })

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
)
  .or('null')
  .configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const GeneratedObjectSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerTypeSchema).array().describe(''),
  Region: RegionSchema,
}).configure({ ref: 'generatedObject' })

export type GeneratedObject = typeof GeneratedObjectSchema.infer

export const InstallmentSchema = type({
  InterestRate: 'number',
  Name: 'string',
  NumberOfInstallments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  PaymentSystemGroupName: 'string',
  PaymentSystemName: 'string',
  TotalValuePlusInterestRate: 'number',
  Value: 'number',
}).configure({ ref: 'Installment' })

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
}).configure({ ref: 'CommertialOffer' })

export type CommertialOffer = typeof CommertialOfferSchema.infer

export const DepartmentSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Department' })

export type Department = typeof DepartmentSchema.infer

export const ImageSchema = type({
  imageId: 'string',
  imageLabel: 'string',
  imageTag: 'string',
  imageText: 'string | null',
  imageUrl: 'string',
}).configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ReferenceIdSchema = type({ Key: 'string', Value: 'string' }).configure({
  ref: 'ReferenceId',
})

export type ReferenceId = typeof ReferenceIdSchema.infer

export const SellerSchema = type({
  addToCartLink: 'string',
  commertialOffer: CommertialOfferSchema,
  sellerDefault: 'boolean',
  sellerId: 'string',
  sellerName: 'string',
}).configure({ ref: 'Seller' })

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
}).configure({ ref: 'Item' })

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
}).configure({ ref: 'Example' })

export type Example = typeof ExampleSchema.infer

export const ResoluOSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ResoluO' })

export type ResoluO = typeof ResoluOSchema.infer

export const TamanhoDaTelaSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TamanhoDaTela' })

export type TamanhoDaTela = typeof TamanhoDaTelaSchema.infer

export const SpecificationFiltersSchema = type({
  'Aplicativos de TV': type(AplicativosDeTVSchema).array().describe(''),
  Resolução: type(ResoluOSchema).array().describe(''),
  'Tamanho da Tela': type(TamanhoDaTelaSchema).array().describe(''),
}).configure({ ref: 'SpecificationFilters' })

export type SpecificationFilters = typeof SpecificationFiltersSchema.infer

export const Example2Schema = type({
  Brands: type(BrandSchema).array().describe(''),
  CategoriesTrees: type(CategoriesTreeSchema).array().describe(''),
  Departments: type(DepartmentSchema).array().describe(''),
  SpecificationFilters: SpecificationFiltersSchema,
}).configure({ ref: 'Example2' })

export type Example2 = typeof Example2Schema.infer

export const ItemsReturnedSchema = type({
  criteria: 'string | null',
  href: 'string',
  name: 'string',
  thumb: 'string',
}).configure({ ref: 'ItemsReturned' })

export type ItemsReturned = typeof ItemsReturnedSchema.infer

export const Example3Schema = type({
  itemsReturned: type(ItemsReturnedSchema).array().describe(''),
}).configure({ ref: 'Example3' })

export type Example3 = typeof Example3Schema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
