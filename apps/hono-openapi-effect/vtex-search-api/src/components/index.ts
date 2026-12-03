import { Schema } from 'effect'

export const AplicativosDeTVSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
        Name: 'Crackle',
        Quantity: 4,
      },
    ],
  })
  .annotate({ identifier: 'AplicativosDeTV' })

export type AplicativosDeTV = Schema.Schema.Type<typeof AplicativosDeTVSchema>

export const BrandSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }],
  })
  .annotate({ identifier: 'Brand' })

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const Child1Schema = Schema.Struct({
  Children: Schema.Array(Schema.String).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
    ],
  })
  .annotate({ identifier: 'Child1' })

export type Child1 = Schema.Schema.Type<typeof Child1Schema>

export const ChildSchema = Schema.Struct({
  Children: Schema.Array(Child1Schema).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Children: [
          { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
          { Children: [], Link: '/Eletronicos/TV/Smart-TV', Name: 'Smart TV', Quantity: 14 },
        ],
        Link: '/Eletronicos/TV',
        Name: 'TV',
        Quantity: 20,
      },
    ],
  })
  .annotate({ identifier: 'Child' })

export type Child = Schema.Schema.Type<typeof ChildSchema>

export const CategoriesTreeSchema = Schema.Struct({
  Children: Schema.Array(ChildSchema).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Children: [
          {
            Children: [
              { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
              { Children: [], Link: '/Eletronicos/TV/Smart-TV', Name: 'Smart TV', Quantity: 14 },
            ],
            Link: '/Eletronicos/TV',
            Name: 'TV',
            Quantity: 20,
          },
        ],
        Link: '/Eletronicos',
        Name: 'Eletrônicos',
        Quantity: 20,
      },
    ],
  })
  .annotate({ identifier: 'CategoriesTree' })

export type CategoriesTree = Schema.Schema.Type<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = Schema.Struct({
  EstimatedTimeSpanToDelivery: Schema.optionalKey(Schema.String),
  Price: Schema.optionalKey(Schema.Number),
  TypeName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DeliverySlaPerType2' })

export type DeliverySlaPerType2 = Schema.Schema.Type<typeof DeliverySlaPerType2Schema>

export const Region2Schema = Schema.NullOr(
  Schema.Struct({
    CountryCode: Schema.optionalKey(Schema.String),
    CultureInfoName: Schema.optionalKey(Schema.String),
    Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    IsPersisted: Schema.optionalKey(Schema.Boolean),
    IsRemoved: Schema.optionalKey(Schema.Boolean),
    Name: Schema.optionalKey(Schema.String),
    ZipCode: Schema.optionalKey(Schema.String),
  }),
).annotate({ identifier: 'Region2' })

export type Region2 = Schema.Schema.Type<typeof Region2Schema>

export const DeliverySlaSampleSchema = Schema.Struct({
  DeliverySlaPerTypes: Schema.Array(DeliverySlaPerType2Schema).annotate({ description: '' }),
  Region: Region2Schema,
})
  .annotate({ jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }] })
  .annotate({ identifier: 'DeliverySlaSample' })

export type DeliverySlaSample = Schema.Schema.Type<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = Schema.Struct({
  EstimatedTimeSpanToDelivery: Schema.String,
  Price: Schema.Number,
  TypeName: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      { EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' },
    ],
  })
  .annotate({ identifier: 'DeliverySlaPerType' })

export type DeliverySlaPerType = Schema.Schema.Type<typeof DeliverySlaPerTypeSchema>

export const RegionSchema = Schema.NullOr(
  Schema.Struct({
    CountryCode: Schema.String,
    CultureInfoName: Schema.String,
    Id: Schema.Number.check(Schema.isInt32()),
    IsPersisted: Schema.Boolean,
    IsRemoved: Schema.Boolean,
    Name: Schema.String,
    ZipCode: Schema.String,
  }),
)
  .annotate({
    jsonSchemaExamples: [
      {
        CountryCode: 'BRA',
        CultureInfoName: 'pt-BR',
        Id: 1,
        IsPersisted: true,
        IsRemoved: false,
        Name: 'Rio',
        ZipCode: '22011050',
      },
    ],
  })
  .annotate({ identifier: 'Region' })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const GeneratedObjectSchema = Schema.Struct({
  DeliverySlaPerTypes: Schema.Array(DeliverySlaPerTypeSchema).annotate({ description: '' }),
  Region: RegionSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        DeliverySlaPerTypes: [
          { EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' },
          { EstimatedTimeSpanToDelivery: '00:00:00', Price: 6.5, TypeName: 'n2_2' },
          { EstimatedTimeSpanToDelivery: '00:00:00', Price: 6.5, TypeName: 'Normal' },
          { EstimatedTimeSpanToDelivery: '00:00:00', Price: 156.5, TypeName: 'P_T' },
        ],
        Region: {
          CountryCode: 'BRA',
          CultureInfoName: 'pt-BR',
          Id: 1,
          IsPersisted: true,
          IsRemoved: false,
          Name: 'Rio',
          ZipCode: '22011050',
        },
      },
    ],
  })
  .annotate({ identifier: 'generatedObject' })

export type GeneratedObject = Schema.Schema.Type<typeof GeneratedObjectSchema>

export const InstallmentSchema = Schema.Struct({
  InterestRate: Schema.Number,
  Name: Schema.String,
  NumberOfInstallments: Schema.Number.check(Schema.isInt32()),
  PaymentSystemGroupName: Schema.String,
  PaymentSystemName: Schema.String,
  TotalValuePlusInterestRate: Schema.Number,
  Value: Schema.Number,
})
  .annotate({
    jsonSchemaExamples: [
      {
        InterestRate: 0,
        Name: 'American Express à vista',
        NumberOfInstallments: 1,
        PaymentSystemGroupName: 'creditCardPaymentGroup',
        PaymentSystemName: 'American Express',
        TotalValuePlusInterestRate: 1000,
        Value: 1000,
      },
    ],
  })
  .annotate({ identifier: 'Installment' })

export type Installment = Schema.Schema.Type<typeof InstallmentSchema>

export const CommertialOfferSchema = Schema.Struct({
  AvailableQuantity: Schema.Number.check(Schema.isInt32()),
  BuyTogether: Schema.Array(Schema.String).annotate({ description: '' }),
  CacheVersionUsedToCallCheckout: Schema.String,
  DeliverySlaSamples: Schema.Array(DeliverySlaSampleSchema).annotate({ description: '' }),
  DeliverySlaSamplesPerRegion: Schema.Record(Schema.String, GeneratedObjectSchema),
  DiscountHighLight: Schema.Array(Schema.String).annotate({ description: '' }),
  GetInfoErrorMessage: Schema.NullOr(Schema.String),
  GiftSkuIds: Schema.Array(Schema.String).annotate({ description: '' }),
  Installments: Schema.Array(InstallmentSchema).annotate({ description: '' }),
  ListPrice: Schema.Number,
  Price: Schema.Number,
  PriceValidUntil: Schema.String,
  Tax: Schema.Number,
  Teasers: Schema.Array(Schema.String).annotate({ description: '' }),
}).annotate({ identifier: 'CommertialOffer' })

export type CommertialOffer = Schema.Schema.Type<typeof CommertialOfferSchema>

export const DepartmentSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }],
  })
  .annotate({ identifier: 'Department' })

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const ImageSchema = Schema.Struct({
  imageId: Schema.String,
  imageLabel: Schema.String,
  imageTag: Schema.String,
  imageText: Schema.NullOr(Schema.String),
  imageUrl: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        imageId: '168969',
        imageLabel: '',
        imageTag:
          '<img src="~/arquivos/ids/168969-#width#-#height#/geladeira.jpg" width="#width#" height="#height#" alt="geladeira" id="" />',
        imageText: 'geladeira',
        imageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168969/geladeira.jpg',
      },
    ],
  })
  .annotate({ identifier: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ReferenceIdSchema = Schema.Struct({ Key: Schema.String, Value: Schema.String })
  .annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '969697' }] })
  .annotate({ identifier: 'ReferenceId' })

export type ReferenceId = Schema.Schema.Type<typeof ReferenceIdSchema>

export const SellerSchema = Schema.Struct({
  addToCartLink: Schema.String,
  commertialOffer: CommertialOfferSchema,
  sellerDefault: Schema.Boolean,
  sellerId: Schema.String,
  sellerName: Schema.String,
}).annotate({ identifier: 'Seller' })

export type Seller = Schema.Schema.Type<typeof SellerSchema>

export const ItemSchema = Schema.Struct({
  COR: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  TAMANHO: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  complementName: Schema.String,
  ean: Schema.String,
  images: Schema.Array(ImageSchema).annotate({ description: '' }),
  itemId: Schema.String,
  measurementUnit: Schema.String,
  name: Schema.String,
  nameComplete: Schema.String,
  referenceId: Schema.optionalKey(Schema.Array(ReferenceIdSchema).annotate({ description: '' })),
  sellers: Schema.Array(SellerSchema).annotate({ description: '' }),
  unitMultiplier: Schema.Number,
  variations: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
}).annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ExampleSchema = Schema.Struct({
  brand: Schema.String,
  categories: Schema.Array(Schema.String).annotate({ description: '' }),
  description: Schema.NullOr(Schema.String),
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  link: Schema.String,
  linkText: Schema.String,
  productId: Schema.String,
  productName: Schema.String,
  productReference: Schema.String,
}).annotate({ identifier: 'Example' })

export type Example = Schema.Schema.Type<typeof ExampleSchema>

export const ResoluOSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
        Name: 'Full-HD',
        Quantity: 10,
      },
    ],
  })
  .annotate({ identifier: 'ResoluO' })

export type ResoluO = Schema.Schema.Type<typeof ResoluOSchema>

export const TamanhoDaTelaSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
        Name: 'Acima de 51 pol.',
        Quantity: 3,
      },
    ],
  })
  .annotate({ identifier: 'TamanhoDaTela' })

export type TamanhoDaTela = Schema.Schema.Type<typeof TamanhoDaTelaSchema>

export const SpecificationFiltersSchema = Schema.Struct({
  'Aplicativos de TV': Schema.Array(AplicativosDeTVSchema).annotate({ description: '' }),
  Resolução: Schema.Array(ResoluOSchema).annotate({ description: '' }),
  'Tamanho da Tela': Schema.Array(TamanhoDaTelaSchema).annotate({ description: '' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        'Aplicativos de TV': [
          {
            Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
            Name: 'Crackle',
            Quantity: 4,
          },
          {
            Link: '/eletronicos/tv/NetFlix?map=c,c,specificationFilter_1517',
            Name: 'NetFlix',
            Quantity: 12,
          },
          {
            Link: '/eletronicos/tv/NetMovies?map=c,c,specificationFilter_1517',
            Name: 'NetMovies',
            Quantity: 4,
          },
          {
            Link: '/eletronicos/tv/Vimeo?map=c,c,specificationFilter_1517',
            Name: 'Vimeo',
            Quantity: 4,
          },
          {
            Link: '/eletronicos/tv/YouTube?map=c,c,specificationFilter_1517',
            Name: 'YouTube',
            Quantity: 13,
          },
        ],
        Resolução: [
          {
            Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
            Name: 'Full-HD',
            Quantity: 10,
          },
          {
            Link: '/eletronicos/tv/HD-Ready?map=c,c,specificationFilter_73',
            Name: 'HD-Ready',
            Quantity: 7,
          },
          {
            Link: '/eletronicos/tv/Ultra-HD?map=c,c,specificationFilter_73',
            Name: 'Ultra-HD',
            Quantity: 2,
          },
        ],
        'Tamanho da Tela': [
          {
            Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
            Name: 'Acima de 51 pol.',
            Quantity: 3,
          },
          {
            Link: '/eletronicos/tv/Até 19 pol.?map=c,c,specificationFilter_74',
            Name: 'Até 19 pol.',
            Quantity: 1,
          },
          {
            Link: '/eletronicos/tv/De 20 a 29 pol.?map=c,c,specificationFilter_74',
            Name: 'De 20 a 29 pol.',
            Quantity: 2,
          },
          {
            Link: '/eletronicos/tv/De 30 a 39 pol.?map=c,c,specificationFilter_74',
            Name: 'De 30 a 39 pol.',
            Quantity: 5,
          },
          {
            Link: '/eletronicos/tv/De 40 a 51 pol.?map=c,c,specificationFilter_74',
            Name: 'De 40 a 51 pol.',
            Quantity: 8,
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'SpecificationFilters' })

export type SpecificationFilters = Schema.Schema.Type<typeof SpecificationFiltersSchema>

export const Example2Schema = Schema.Struct({
  Brands: Schema.Array(BrandSchema).annotate({ description: '' }),
  CategoriesTrees: Schema.Array(CategoriesTreeSchema).annotate({ description: '' }),
  Departments: Schema.Array(DepartmentSchema).annotate({ description: '' }),
  SpecificationFilters: SpecificationFiltersSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        Brands: [
          { Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 },
          { Link: '/eletronicos/tv/Samsung', Name: 'Samsung', Quantity: 5 },
          { Link: '/eletronicos/tv/Philco', Name: 'Philco', Quantity: 6 },
          { Link: '/eletronicos/tv/AOC', Name: 'AOC', Quantity: 2 },
          { Link: '/eletronicos/tv/Semp', Name: 'Semp', Quantity: 1 },
          { Link: '/eletronicos/tv/Toshiba', Name: 'Toshiba', Quantity: 2 },
          { Link: '/eletronicos/tv/TCL', Name: 'TCL', Quantity: 3 },
        ],
        CategoriesTrees: [
          {
            Children: [
              {
                Children: [
                  { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
                  {
                    Children: [],
                    Link: '/Eletronicos/TV/Smart-TV',
                    Name: 'Smart TV',
                    Quantity: 14,
                  },
                ],
                Link: '/Eletronicos/TV',
                Name: 'TV',
                Quantity: 20,
              },
            ],
            Link: '/Eletronicos',
            Name: 'Eletrônicos',
            Quantity: 20,
          },
        ],
        Departments: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }],
        SpecificationFilters: {
          'Aplicativos de TV': [
            {
              Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
              Name: 'Crackle',
              Quantity: 4,
            },
            {
              Link: '/eletronicos/tv/NetFlix?map=c,c,specificationFilter_1517',
              Name: 'NetFlix',
              Quantity: 12,
            },
            {
              Link: '/eletronicos/tv/NetMovies?map=c,c,specificationFilter_1517',
              Name: 'NetMovies',
              Quantity: 4,
            },
            {
              Link: '/eletronicos/tv/Vimeo?map=c,c,specificationFilter_1517',
              Name: 'Vimeo',
              Quantity: 4,
            },
            {
              Link: '/eletronicos/tv/YouTube?map=c,c,specificationFilter_1517',
              Name: 'YouTube',
              Quantity: 13,
            },
          ],
          Resolução: [
            {
              Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
              Name: 'Full-HD',
              Quantity: 10,
            },
            {
              Link: '/eletronicos/tv/HD-Ready?map=c,c,specificationFilter_73',
              Name: 'HD-Ready',
              Quantity: 7,
            },
            {
              Link: '/eletronicos/tv/Ultra-HD?map=c,c,specificationFilter_73',
              Name: 'Ultra-HD',
              Quantity: 2,
            },
          ],
          'Tamanho da Tela': [
            {
              Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
              Name: 'Acima de 51 pol.',
              Quantity: 3,
            },
            {
              Link: '/eletronicos/tv/Até 19 pol.?map=c,c,specificationFilter_74',
              Name: 'Até 19 pol.',
              Quantity: 1,
            },
            {
              Link: '/eletronicos/tv/De 20 a 29 pol.?map=c,c,specificationFilter_74',
              Name: 'De 20 a 29 pol.',
              Quantity: 2,
            },
            {
              Link: '/eletronicos/tv/De 30 a 39 pol.?map=c,c,specificationFilter_74',
              Name: 'De 30 a 39 pol.',
              Quantity: 5,
            },
            {
              Link: '/eletronicos/tv/De 40 a 51 pol.?map=c,c,specificationFilter_74',
              Name: 'De 40 a 51 pol.',
              Quantity: 8,
            },
          ],
        },
      },
    ],
  })
  .annotate({ identifier: 'Example2' })

export type Example2 = Schema.Schema.Type<typeof Example2Schema>

export const ItemsReturnedSchema = Schema.Struct({
  criteria: Schema.NullOr(Schema.String),
  href: Schema.String,
  name: Schema.String,
  thumb: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
        href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
        name: 'geladeira em Departamento 8',
        thumb: '',
      },
    ],
  })
  .annotate({ identifier: 'ItemsReturned' })

export type ItemsReturned = Schema.Schema.Type<typeof ItemsReturnedSchema>

export const Example3Schema = Schema.Struct({
  itemsReturned: Schema.Array(ItemsReturnedSchema).annotate({ description: '' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        itemsReturned: [
          {
            criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
            href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
            name: 'geladeira em Departamento 8',
            thumb: '',
          },
          {
            criteria: '£geladeira em Eletrodoméstico¢/eletrodomestico/geladeira',
            href: 'https://ambienteqa.vtexcommercestable.com.br/eletrodomestico/geladeira',
            name: 'geladeira em Eletrodoméstico',
            thumb: '',
          },
          {
            criteria: null,
            href: 'https://ambienteqa.vtexcommercestable.com.br/geladeiraeli/p',
            name: 'geladeira eli',
            thumb:
              '<img src="https://ambienteqa.vteximg.com.br/arquivos/ids/168969-25-25/geladeira.jpg" width="25" height="25" alt="geladeira" id="" />',
          },
          {
            criteria: null,
            href: 'https://ambienteqa.vtexcommercestable.com.br/prevendageladeira/p',
            name: 'pre venda geladeira',
            thumb:
              '<img src="https://ambienteqa.vteximg.com.br/arquivos/ids/168964-25-25/gela.jpg" width="25" height="25" alt="gela" id="" />',
          },
          {
            criteria: null,
            href: 'https://ambienteqa.vtexcommercestable.com.br/geladeira/p',
            name: 'geladeira',
            thumb:
              '<img src="https://ambienteqa.vteximg.com.br/arquivos/ids/168951-25-25/geladeira.jpg" width="25" height="25" alt="geladeira" id="" />',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'Example3' })

export type Example3 = Schema.Schema.Type<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
