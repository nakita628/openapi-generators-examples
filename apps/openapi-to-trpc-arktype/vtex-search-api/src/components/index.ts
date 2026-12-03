import { type } from 'arktype'

export const AplicativosDeTVSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AplicativosDeTVSchema = typeof AplicativosDeTVSchema.infer

export const BrandSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type BrandSchema = typeof BrandSchema.infer

export const Child1Schema = type({
  Children: type('string[]').describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Child1Schema = typeof Child1Schema.infer

export const ChildSchema = type({
  Children: type(Child1Schema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ChildSchema = typeof ChildSchema.infer

export const CategoriesTreeSchema = type({
  Children: type(ChildSchema).array().describe(''),
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CategoriesTreeSchema = typeof CategoriesTreeSchema.infer

export const DeliverySlaPerType2Schema = type({
  'EstimatedTimeSpanToDelivery?': 'string',
  'Price?': 'number',
  'TypeName?': 'string',
})

export type DeliverySlaPerType2Schema = typeof DeliverySlaPerType2Schema.infer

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

export type Region2Schema = typeof Region2Schema.infer

export const DeliverySlaSampleSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerType2Schema).array().describe(''),
  Region: Region2Schema,
})

export type DeliverySlaSampleSchema = typeof DeliverySlaSampleSchema.infer

export const DeliverySlaPerTypeSchema = type({
  EstimatedTimeSpanToDelivery: 'string',
  Price: 'number',
  TypeName: 'string',
})

export type DeliverySlaPerTypeSchema = typeof DeliverySlaPerTypeSchema.infer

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

export type RegionSchema = typeof RegionSchema.infer

export const GeneratedObjectSchema = type({
  DeliverySlaPerTypes: type(DeliverySlaPerTypeSchema).array().describe(''),
  Region: RegionSchema,
})

export type GeneratedObjectSchema = typeof GeneratedObjectSchema.infer

export const InstallmentSchema = type({
  InterestRate: 'number',
  Name: 'string',
  NumberOfInstallments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  PaymentSystemGroupName: 'string',
  PaymentSystemName: 'string',
  TotalValuePlusInterestRate: 'number',
  Value: 'number',
})

export type InstallmentSchema = typeof InstallmentSchema.infer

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

export type CommertialOfferSchema = typeof CommertialOfferSchema.infer

export const DepartmentSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DepartmentSchema = typeof DepartmentSchema.infer

export const ImageSchema = type({
  imageId: 'string',
  imageLabel: 'string',
  imageTag: 'string',
  imageText: 'string | null',
  imageUrl: 'string',
})

export type ImageSchema = typeof ImageSchema.infer

export const ReferenceIdSchema = type({ Key: 'string', Value: 'string' })

export type ReferenceIdSchema = typeof ReferenceIdSchema.infer

export const SellerSchema = type({
  addToCartLink: 'string',
  commertialOffer: CommertialOfferSchema,
  sellerDefault: 'boolean',
  sellerId: 'string',
  sellerName: 'string',
})

export type SellerSchema = typeof SellerSchema.infer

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

export type ItemSchema = typeof ItemSchema.infer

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

export type ExampleSchema = typeof ExampleSchema.infer

export const ResoluOSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ResoluOSchema = typeof ResoluOSchema.infer

export const TamanhoDaTelaSchema = type({
  Link: 'string',
  Name: 'string',
  Quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TamanhoDaTelaSchema = typeof TamanhoDaTelaSchema.infer

export const SpecificationFiltersSchema = type({
  'Aplicativos de TV': type(AplicativosDeTVSchema).array().describe(''),
  Resolução: type(ResoluOSchema).array().describe(''),
  'Tamanho da Tela': type(TamanhoDaTelaSchema).array().describe(''),
})

export type SpecificationFiltersSchema = typeof SpecificationFiltersSchema.infer

export const Example2Schema = type({
  Brands: type(BrandSchema).array().describe(''),
  CategoriesTrees: type(CategoriesTreeSchema).array().describe(''),
  Departments: type(DepartmentSchema).array().describe(''),
  SpecificationFilters: SpecificationFiltersSchema,
})

export type Example2Schema = typeof Example2Schema.infer

export const ItemsReturnedSchema = type({
  criteria: 'string | null',
  href: 'string',
  name: 'string',
  thumb: 'string',
})

export type ItemsReturnedSchema = typeof ItemsReturnedSchema.infer

export const Example3Schema = type({
  itemsReturned: type(ItemsReturnedSchema).array().describe(''),
})

export type Example3Schema = typeof Example3Schema.infer
