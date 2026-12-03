import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AplicativosDeTVSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
      Name: 'Crackle',
      Quantity: 4,
    },
  ],
})

export type AplicativosDeTV = Schema.Schema.Type<typeof AplicativosDeTVSchema>

export const BrandSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }],
})

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const Child1Schema = Schema.Struct({
  Children: Schema.Array(Schema.String).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
  ],
})

export type Child1 = Schema.Schema.Type<typeof Child1Schema>

export const ChildSchema = Schema.Struct({
  Children: Schema.Array(Child1Schema).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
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

export type Child = Schema.Schema.Type<typeof ChildSchema>

export const CategoriesTreeSchema = Schema.Struct({
  Children: Schema.Array(ChildSchema).annotate({ description: '' }),
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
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

export type CategoriesTree = Schema.Schema.Type<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = Schema.Struct({
  EstimatedTimeSpanToDelivery: Schema.optionalKey(Schema.String),
  Price: Schema.optionalKey(Schema.Number),
  TypeName: Schema.optionalKey(Schema.String),
})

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
)

export type Region2 = Schema.Schema.Type<typeof Region2Schema>

export const DeliverySlaSampleSchema = Schema.Struct({
  DeliverySlaPerTypes: Schema.Array(DeliverySlaPerType2Schema).annotate({ description: '' }),
  Region: Region2Schema,
}).annotate({ jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }] })

export type DeliverySlaSample = Schema.Schema.Type<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = Schema.Struct({
  EstimatedTimeSpanToDelivery: Schema.String,
  Price: Schema.Number,
  TypeName: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' },
  ],
})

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
).annotate({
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

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const GeneratedObjectSchema = Schema.Struct({
  DeliverySlaPerTypes: Schema.Array(DeliverySlaPerTypeSchema).annotate({ description: '' }),
  Region: RegionSchema,
}).annotate({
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

export type GeneratedObject = Schema.Schema.Type<typeof GeneratedObjectSchema>

export const InstallmentSchema = Schema.Struct({
  InterestRate: Schema.Number,
  Name: Schema.String,
  NumberOfInstallments: Schema.Number.check(Schema.isInt32()),
  PaymentSystemGroupName: Schema.String,
  PaymentSystemName: Schema.String,
  TotalValuePlusInterestRate: Schema.Number,
  Value: Schema.Number,
}).annotate({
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
})

export type CommertialOffer = Schema.Schema.Type<typeof CommertialOfferSchema>

export const DepartmentSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }],
})

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const ImageSchema = Schema.Struct({
  imageId: Schema.String,
  imageLabel: Schema.String,
  imageTag: Schema.String,
  imageText: Schema.NullOr(Schema.String),
  imageUrl: Schema.String,
}).annotate({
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

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ReferenceIdSchema = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '969697' }] })

export type ReferenceId = Schema.Schema.Type<typeof ReferenceIdSchema>

export const SellerSchema = Schema.Struct({
  addToCartLink: Schema.String,
  commertialOffer: CommertialOfferSchema,
  sellerDefault: Schema.Boolean,
  sellerId: Schema.String,
  sellerName: Schema.String,
})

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
})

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
})

export type Example = Schema.Schema.Type<typeof ExampleSchema>

export const ResoluOSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
      Name: 'Full-HD',
      Quantity: 10,
    },
  ],
})

export type ResoluO = Schema.Schema.Type<typeof ResoluOSchema>

export const TamanhoDaTelaSchema = Schema.Struct({
  Link: Schema.String,
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
      Name: 'Acima de 51 pol.',
      Quantity: 3,
    },
  ],
})

export type TamanhoDaTela = Schema.Schema.Type<typeof TamanhoDaTelaSchema>

export const SpecificationFiltersSchema = Schema.Struct({
  'Aplicativos de TV': Schema.Array(AplicativosDeTVSchema).annotate({ description: '' }),
  Resolução: Schema.Array(ResoluOSchema).annotate({ description: '' }),
  'Tamanho da Tela': Schema.Array(TamanhoDaTelaSchema).annotate({ description: '' }),
}).annotate({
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

export type SpecificationFilters = Schema.Schema.Type<typeof SpecificationFiltersSchema>

export const Example2Schema = Schema.Struct({
  Brands: Schema.Array(BrandSchema).annotate({ description: '' }),
  CategoriesTrees: Schema.Array(CategoriesTreeSchema).annotate({ description: '' }),
  Departments: Schema.Array(DepartmentSchema).annotate({ description: '' }),
  SpecificationFilters: SpecificationFiltersSchema,
}).annotate({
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

export type Example2 = Schema.Schema.Type<typeof Example2Schema>

export const ItemsReturnedSchema = Schema.Struct({
  criteria: Schema.NullOr(Schema.String),
  href: Schema.String,
  name: Schema.String,
  thumb: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
      href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
      name: 'geladeira em Departamento 8',
      thumb: '',
    },
  ],
})

export type ItemsReturned = Schema.Schema.Type<typeof ItemsReturnedSchema>

export const Example3Schema = Schema.Struct({
  itemsReturned: Schema.Array(ItemsReturnedSchema).annotate({ description: '' }),
}).annotate({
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

export type Example3 = Schema.Schema.Type<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCatalogSystemPubFacetsCategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Id: Schema.Number.check(Schema.isInt()).annotate({
          description: "Category's facet ID.",
          jsonSchemaExamples: [45],
        }),
        Name: Schema.String.annotate({
          description: "Category's facet name.",
          jsonSchemaExamples: ['Tamanho Global'],
        }),
      }).annotate({
        description: "Object with name and ID of the category's facet.",
        jsonSchemaExamples: [{ Id: 45, Name: 'Tamanho Global' }],
      }),
    ),
  ),
})

export const getApiCatalogSystemPubFacetsSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ term: Schema.String.annotate({ jsonSchemaExamples: ['2'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map: Schema.String.annotate({ jsonSchemaExamples: ['c'] }),
      _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Brands: Schema.Array(
        Schema.Struct({
          Link: Schema.String.annotate({
            description: 'Link of the facet.',
            jsonSchemaExamples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
          }),
          LinkEncoded: Schema.String.annotate({
            description: 'Enconded link of the facet.',
            jsonSchemaExamples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
          }),
          Map: Schema.String.annotate({
            description: 'Mapping of the facet.',
            jsonSchemaExamples: ['b'],
          }),
          Name: Schema.String.annotate({
            description: 'Brand name.',
            jsonSchemaExamples: ['Merch XP'],
          }),
          Position: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Position of the facet.',
            jsonSchemaExamples: [1],
          }),
          Quantity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of facets.',
            jsonSchemaExamples: [2],
          }),
          Value: Schema.String.annotate({
            description: 'Value of the facet.',
            jsonSchemaExamples: ['Merch-XP'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              Link: '/1/1234600/1/Merch-XP?map=c,c,b,b',
              LinkEncoded: '/1/1234600/1/Merch-XP?map=c,c,b,b',
              Map: 'b',
              Name: 'Merch XP',
              Position: null,
              Quantity: 2,
              Value: 'Merch-XP',
            },
          ],
        }),
      ).annotate({
        description: 'Array of general information about the brands.',
        jsonSchemaExamples: [
          [
            {
              Link: '/1/1234600/1/Merch-XP?map=c,c,b,b',
              LinkEncoded: '/1/1234600/1/Merch-XP?map=c,c,b,b',
              Map: 'b',
              Name: 'Merch XP',
              Position: null,
              Quantity: 2,
              Value: 'Merch-XP',
            },
            {
              Link: '/1/1234600/1/Ze?map=c,c,b,b',
              LinkEncoded: '/1/1234600/1/Ze?map=c,c,b,b',
              Map: 'b',
              Name: 'Zé',
              Position: null,
              Quantity: 2,
              Value: 'Ze',
            },
          ],
        ],
      }),
      CategoriesTrees: Schema.Array(
        Schema.Struct({
          Children: Schema.Array(
            Schema.Struct({
              Children: Schema.Array(Schema.Unknown).annotate({
                description: 'Category children.',
                jsonSchemaExamples: [[]],
              }),
              Id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Category ID.',
                jsonSchemaExamples: [1],
              }),
              Link: Schema.String.annotate({
                description: 'Link of the facet.',
                jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
              LinkEncoded: Schema.String.annotate({
                description: 'Encoded link of the facet.',
                jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
              Map: Schema.String.annotate({
                description: 'Mapping of the facet.',
                jsonSchemaExamples: ['c'],
              }),
              Name: Schema.String.annotate({
                description: 'Category name.',
                jsonSchemaExamples: ['Beers Beers Mesmo'],
              }),
              Position: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Position of the facet.',
                jsonSchemaExamples: [1],
              }),
              Quantity: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity of the facets.',
                jsonSchemaExamples: [4],
              }),
              Value: Schema.String.annotate({
                description: 'Value of the facet.',
                jsonSchemaExamples: ['Beers-Beers-Mesmo'],
              }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  Children: [],
                  Id: 2,
                  Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  Map: 'c',
                  Name: 'Lager Beers',
                  Position: null,
                  Quantity: 1,
                  Value: 'Lager-Beers',
                },
              ],
            }),
          ).annotate({
            description: 'Category children.',
            jsonSchemaExamples: [
              [
                {
                  Children: [],
                  Id: 2,
                  Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  Map: 'c',
                  Name: 'Lager Beers',
                  Position: null,
                  Quantity: 1,
                  Value: 'Lager-Beers',
                },
              ],
            ],
          }),
          Id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Category ID.',
            jsonSchemaExamples: [1],
          }),
          Link: Schema.String.annotate({
            description: 'Link of the facet.',
            jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
          }),
          LinkEncoded: Schema.String.annotate({
            description: 'Encoded link of the facet.',
            jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
          }),
          Map: Schema.String.annotate({
            description: 'Mapping of the facet.',
            jsonSchemaExamples: ['c'],
          }),
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Beers Beers Mesmo'],
          }),
          Position: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Position of the facet.',
            jsonSchemaExamples: [1],
          }),
          Quantity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of the facets.',
            jsonSchemaExamples: [4],
          }),
          Value: Schema.String.annotate({
            description: 'Value of the facet.',
            jsonSchemaExamples: ['Beers-Beers-Mesmo'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              Children: [
                {
                  Children: [],
                  Id: 2,
                  Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  Map: 'c',
                  Name: 'Lager Beers',
                  Position: null,
                  Quantity: 1,
                  Value: 'Lager-Beers',
                },
              ],
              Id: 1,
              Link: '/Beers-Beers-Mesmo/1?map=c,b',
              LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
              Map: 'c',
              Name: 'Beers Beers Mesmo',
              Position: null,
              Quantity: 4,
              Value: 'Beers-Beers-Mesmo',
            },
          ],
        }),
      ).annotate({
        description: 'Array of the category tree.',
        jsonSchemaExamples: [
          [
            {
              Children: [
                {
                  Children: [],
                  Id: 2,
                  Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                  Map: 'c',
                  Name: 'Lager Beers',
                  Position: null,
                  Quantity: 1,
                  Value: 'Lager-Beers',
                },
              ],
              Id: 1,
              Link: '/Beers-Beers-Mesmo/1?map=c,b',
              LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
              Map: 'c',
              Name: 'Beers Beers Mesmo',
              Position: null,
              Quantity: 4,
              Value: 'Beers-Beers-Mesmo',
            },
            {
              Children: [],
              Id: 1234571,
              Link: '/Jogos/1?map=c,b',
              LinkEncoded: '/Jogos/1?map=c,b',
              Map: 'c',
              Name: 'Jogos',
              Position: null,
              Quantity: 2,
              Value: 'Jogos',
            },
          ],
        ],
      }),
      Departments: Schema.Array(
        Schema.Struct({
          Link: Schema.String.annotate({
            description: 'Link of the facet.',
            jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
          }),
          LinkEncoded: Schema.String.annotate({
            description: 'Encoded link of the facet.',
            jsonSchemaExamples: ['/Beers-Beers-Mesmo/1?map=c,b'],
          }),
          Map: Schema.String.annotate({
            description: 'Mapping of the facet.',
            jsonSchemaExamples: ['c'],
          }),
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Beers Beers Mesmo'],
          }),
          Position: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Position of the facets.',
            jsonSchemaExamples: [1],
          }),
          Quantity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of facets.',
            jsonSchemaExamples: [2],
          }),
          Value: Schema.String.annotate({
            description: 'Value of the facet.',
            jsonSchemaExamples: ['Beers-Beers-Mesmo'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              Link: '/Beers-Beers-Mesmo/1?map=c,b',
              LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
              Map: 'c',
              Name: 'Beers Beers Mesmo',
              Position: null,
              Quantity: 2,
              Value: 'Beers-Beers-Mesmo',
            },
          ],
        }),
      ).annotate({
        description: 'Array of general information about the categories.',
        jsonSchemaExamples: [
          [
            {
              Link: '/Beers-Beers-Mesmo/1?map=c,b',
              LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
              Map: 'c',
              Name: 'Beers Beers Mesmo',
              Position: null,
              Quantity: 2,
              Value: 'Beers-Beers-Mesmo',
            },
            {
              Link: '/Merch-Integration-Category-||/1?map=c,b',
              LinkEncoded: '/Merch-Integration-Category-%7C%7C/1?map=c,b',
              Map: 'c',
              Name: 'Merch Integration Category ||',
              Position: null,
              Quantity: 2,
              Value: 'Merch-Integration-Category-||',
            },
          ],
        ],
      }),
      PriceRanges: Schema.Array(Schema.Unknown).annotate({
        description: 'Array with general information of the price ranges.',
        jsonSchemaExamples: [[]],
      }),
      SpecificationFilters: Schema.Struct({}).annotate({
        description: 'Object with general information of specifications.',
        jsonSchemaExamples: [{}],
      }),
      Summary: Schema.Struct({
        Brands: Schema.Struct({
          DisplayedItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of displayed items.',
            jsonSchemaExamples: [10],
          }),
          TotalItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of total items.',
            jsonSchemaExamples: [10],
          }),
        }).annotate({
          description: "Brands' quantity of displayed and total items.",
          jsonSchemaExamples: [{ DisplayedItems: 10, TotalItems: 10 }],
        }),
        CategoriesTrees: Schema.Struct({
          DisplayedItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of displayed items.',
            jsonSchemaExamples: [13],
          }),
          TotalItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of total items.',
            jsonSchemaExamples: [13],
          }),
        }).annotate({
          description: "Category tree's quantity of displayed and total items.",
          jsonSchemaExamples: [{ DisplayedItems: 13, TotalItems: 13 }],
        }),
        Departments: Schema.Struct({
          DisplayedItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of displayed items.',
            jsonSchemaExamples: [8],
          }),
          TotalItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of total items.',
            jsonSchemaExamples: [8],
          }),
        }).annotate({
          description: "Departments' quantity of displayed and total items.",
          jsonSchemaExamples: [{ DisplayedItems: 8, TotalItems: 8 }],
        }),
        PriceRanges: Schema.Struct({
          DisplayedItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of displayed items.',
            jsonSchemaExamples: [0],
          }),
          TotalItems: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of total items.',
            jsonSchemaExamples: [0],
          }),
        }).annotate({
          description: "Price ranges' quantity of displayed and total items.",
          jsonSchemaExamples: [{ DisplayedItems: 0, TotalItems: 0 }],
        }),
        SpecificationFilters: Schema.Struct({}).annotate({
          description: "Specification filters' quantity of displayed and total items.",
          jsonSchemaExamples: [{}],
        }),
      }).annotate({
        description: 'Summary of the facets.',
        jsonSchemaExamples: [
          {
            Brands: { DisplayedItems: 10, TotalItems: 10 },
            CategoriesTrees: { DisplayedItems: 13, TotalItems: 13 },
            Departments: { DisplayedItems: 8, TotalItems: 8 },
            PriceRanges: { DisplayedItems: 0, TotalItems: 0 },
            SpecificationFilters: {},
          },
        ],
      }),
    }),
  ),
})

export const getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
  },
)

export const getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            allSpecifications: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification.',
                jsonSchemaExamples: ['Percentual'],
              }),
            ).annotate({
              description: "Array of the product's specifications.",
              jsonSchemaExamples: [['Percentuals', 'Percentual']],
            }),
            allSpecificationsGroups: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification group',
                jsonSchemaExamples: ['Teste da Api2'],
              }),
            ).annotate({
              description: "Array of the product's specifications groups.",
              jsonSchemaExamples: [['Total', 'Teste da Api2']],
            }),
            brand: Schema.String.annotate({
              description: 'Brand name.',
              jsonSchemaExamples: ['Hoegaarden'],
            }),
            brandId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Product brand ID.',
              jsonSchemaExamples: [2000004],
            }),
            brandImageUrl: Schema.String.annotate({
              description: "Product's brand image URL.",
              jsonSchemaExamples: [
                'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
              ],
            }),
            categories: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories URLs.",
              jsonSchemaExamples: [['/Beers Beers Mesmo/']],
            }),
            categoriesIds: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories IDs.",
              jsonSchemaExamples: [['/1/']],
            }),
            categoryId: Schema.String.annotate({
              description: 'Product category ID.',
              jsonSchemaExamples: ['1'],
            }),
            clusterHighlights: Schema.Struct({}).annotate({
              description: 'Cluster highlight ID and name.',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
            description: Schema.NullOr(Schema.String).annotate({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              jsonSchemaExamples: ['Description example'],
            }),
            items: Schema.Array(
              Schema.Struct({
                Videos: Schema.Array(Schema.Unknown).annotate({
                  description: 'Videos.',
                  jsonSchemaExamples: [[]],
                }),
                complementName: Schema.String.annotate({
                  description: 'SKU complement name.',
                  jsonSchemaExamples: ['Complement name'],
                }),
                ean: Schema.String.annotate({
                  description:
                    'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                  jsonSchemaExamples: ['12345567'],
                }),
                estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                  description: 'Estimated date arrival.',
                  jsonSchemaExamples: [''],
                }),
                images: Schema.Array(
                  Schema.Struct({
                    imageId: Schema.String.annotate({
                      description: 'Image ID.',
                      jsonSchemaExamples: ['155489'],
                    }),
                    imageLabel: Schema.String.annotate({
                      description: 'Image label.',
                      jsonSchemaExamples: ['Label test'],
                    }),
                    imageLastModified: Schema.String.annotate({
                      description: 'Date and time of the last update of the image.',
                      jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                    }),
                    imageTag: Schema.String.annotate({
                      description: 'Image tag.',
                      jsonSchemaExamples: [
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      ],
                    }),
                    imageText: Schema.NullOr(Schema.String).annotate({
                      description: 'Image text.',
                      jsonSchemaExamples: ['hoegaarden-kit'],
                    }),
                    imageUrl: Schema.String.annotate({
                      description: 'Image URL.',
                      jsonSchemaExamples: [
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      ],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of information about the SKU image.',
                  jsonSchemaExamples: [
                    [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  ],
                }),
                isKit: Schema.Boolean.annotate({
                  description: 'If the SKU is part of a kit.',
                  jsonSchemaExamples: [true],
                }),
                itemId: Schema.String.annotate({
                  description: 'SKU ID.',
                  jsonSchemaExamples: ['310118469'],
                }),
                kitItems: Schema.Array(
                  Schema.Struct({
                    amount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Amount of the SKU component in the kit.',
                      jsonSchemaExamples: [6],
                    }),
                    itemId: Schema.String.annotate({
                      description: 'SKU kit component ID.',
                      jsonSchemaExamples: ['310118466'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
                ).annotate({
                  description: 'Array with information of SKUs components from a Kit.',
                  jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
                }),
                measurementUnit: Schema.String.annotate({
                  description:
                    "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                  jsonSchemaExamples: ['un'],
                }),
                modalType: Schema.NullOr(Schema.String).annotate({
                  description: 'Modal Type.',
                  jsonSchemaExamples: ['Modal Type test'],
                }),
                name: Schema.String.annotate({
                  description: 'SKU name.',
                  jsonSchemaExamples: ['Kit com 6'],
                }),
                nameComplete: Schema.String.annotate({
                  description: 'SKU complete name.',
                  jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
                }),
                referenceId: Schema.Array(
                  Schema.Struct({
                    Key: Schema.String.annotate({
                      description: 'Reference Code.',
                      jsonSchemaExamples: ['RefId'],
                    }),
                    Value: Schema.String.annotate({
                      description:
                        'Unique reference code used internally for organizational purposes.',
                      jsonSchemaExamples: ['000806'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
                ).annotate({
                  description: 'Reference code ID.',
                  jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
                }),
                sellers: Schema.Array(
                  Schema.Struct({
                    addToCartLink: Schema.String.annotate({
                      description: 'URL to add the product to the cart.',
                      jsonSchemaExamples: [
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      ],
                    }),
                    commertialOffer: Schema.Struct({
                      AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Use the `IsAvailable` field instead.',
                        jsonSchemaExamples: [16],
                      }),
                      BuyTogether: Schema.Array(Schema.Unknown).annotate({
                        description:
                          'Array of other products that can be bought together with the product in question.',
                        jsonSchemaExamples: [[]],
                      }),
                      CacheVersionUsedToCallCheckout: Schema.String.annotate({
                        description: 'Cache version used to call checkout.',
                        jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                      }),
                      DeliverySlaSamples: Schema.Array(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [null],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ).annotate({
                        description: 'Delivery SLA samples.',
                        jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                      }),
                      DeliverySlaSamplesPerRegion: Schema.Struct({
                        '0': Schema.optionalKey(
                          Schema.Struct({
                            DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                              description: 'Delivery SLA per types.',
                              jsonSchemaExamples: [[]],
                            }),
                            Region: Schema.NullOr(Schema.String).annotate({
                              description: 'Region.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            description: 'Delivery SLA ID.',
                            jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          }),
                        ),
                      }).annotate({
                        description: 'Delivery SLA samples per region.',
                        jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                      }),
                      DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                        description: 'Discount hightlight.',
                        jsonSchemaExamples: [[]],
                      }),
                      GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                        description: 'Get info error message.',
                        jsonSchemaExamples: [null],
                      }),
                      GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                        description: 'Array of SKU gifts IDs.',
                        jsonSchemaExamples: [[]],
                      }),
                      Installments: Schema.Array(
                        Schema.Struct({
                          InterestRate: Schema.Number.annotate({
                            description: 'Interest rate of the installment.',
                            jsonSchemaExamples: [0],
                          }),
                          Name: Schema.String.annotate({
                            description: 'Name of the installment.',
                            jsonSchemaExamples: ['Visa à vista'],
                          }),
                          NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of the installment.',
                            jsonSchemaExamples: [1],
                          }),
                          PaymentSystemGroupName: Schema.String.annotate({
                            description: 'Payment system group name of the installment.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          PaymentSystemName: Schema.String.annotate({
                            description: 'Payment system name of the installment.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          TotalValuePlusInterestRate: Schema.Number.annotate({
                            description: 'Total value plus interest rate of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                          Value: Schema.Number.annotate({
                            description: 'Value of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Installments options.',
                        jsonSchemaExamples: [
                          [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                          ],
                        ],
                      }),
                      IsAvailable: Schema.Boolean.annotate({
                        description: 'If the product is available or not.',
                        jsonSchemaExamples: [true],
                      }),
                      ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                        description: 'Item metadata attachment.',
                        jsonSchemaExamples: [[]],
                      }),
                      ListPrice: Schema.Number.annotate({
                        description: 'List price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PaymentOptions: Schema.Struct({
                        availableAccounts: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available accounts.',
                          jsonSchemaExamples: [[]],
                        }),
                        availableTokens: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available tokens.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCardMessages.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCards: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCards.',
                          jsonSchemaExamples: [[]],
                        }),
                        installmentOptions: Schema.Array(
                          Schema.Struct({
                            bin: Schema.NullOr(Schema.String).annotate({
                              description: 'Bin.',
                              jsonSchemaExamples: [null],
                            }),
                            installments: Schema.Array(
                              Schema.Struct({
                                count: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Count.',
                                  jsonSchemaExamples: [1],
                                }),
                                hasInterestRate: Schema.Boolean.annotate({
                                  description: 'Has interest rate.',
                                  jsonSchemaExamples: [false],
                                }),
                                interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Interest rate.',
                                  jsonSchemaExamples: [0],
                                }),
                                sellerMerchantInstallments: Schema.Array(
                                  Schema.Struct({
                                    count: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Count.',
                                      jsonSchemaExamples: [1],
                                    }),
                                    hasInterestRate: Schema.Boolean.annotate({
                                      description: 'Has interest rate.',
                                      jsonSchemaExamples: [false],
                                    }),
                                    id: Schema.String.annotate({
                                      description: 'ID.',
                                      jsonSchemaExamples: ['MERCH'],
                                    }),
                                    interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Interest rate.',
                                      jsonSchemaExamples: [0],
                                    }),
                                    total: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Total.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                    value: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Value.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                  }).annotate({
                                    jsonSchemaExamples: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  }),
                                ).annotate({
                                  description: 'Seller merchant installments.',
                                  jsonSchemaExamples: [
                                    [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  ],
                                }),
                                total: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Total.',
                                  jsonSchemaExamples: [4200],
                                }),
                                value: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Value.',
                                  jsonSchemaExamples: [4200],
                                }),
                              }).annotate({
                                jsonSchemaExamples: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                              }),
                            ).annotate({
                              description: 'Installments.',
                              jsonSchemaExamples: [
                                [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                ],
                              ],
                            }),
                            paymentGroupName: Schema.String.annotate({
                              description: 'Payment group name.',
                              jsonSchemaExamples: ['creditCardPaymentGroup'],
                            }),
                            paymentName: Schema.String.annotate({
                              description: 'Payment name.',
                              jsonSchemaExamples: ['Visa'],
                            }),
                            paymentSystem: Schema.String.annotate({
                              description: 'Payment system.',
                              jsonSchemaExamples: ['2'],
                            }),
                            value: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value.',
                              jsonSchemaExamples: [4200],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'installment options.',
                          jsonSchemaExamples: [
                            [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                          ],
                        }),
                        paymentSystems: Schema.Array(
                          Schema.Struct({
                            availablePayments: Schema.NullOr(Schema.String).annotate({
                              description: 'Available payments.',
                              jsonSchemaExamples: [''],
                            }),
                            description: Schema.NullOr(Schema.String).annotate({
                              description: 'Description.',
                              jsonSchemaExamples: [''],
                            }),
                            dueDate: Schema.String.annotate({
                              description: 'Due date.',
                              jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                            }),
                            groupName: Schema.String.annotate({
                              description: 'Group name.',
                              jsonSchemaExamples: ['promissoryPaymentGroup'],
                            }),
                            id: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'ID.',
                              jsonSchemaExamples: [17],
                            }),
                            isCustom: Schema.Boolean.annotate({
                              description: 'If is custom or not.',
                              jsonSchemaExamples: [false],
                            }),
                            name: Schema.String.annotate({
                              description: 'Name.',
                              jsonSchemaExamples: ['Promissory'],
                            }),
                            requiresAuthentication: Schema.Boolean.annotate({
                              description: 'If requires authentication.',
                              jsonSchemaExamples: [false],
                            }),
                            requiresDocument: Schema.Boolean.annotate({
                              description: 'If requires document or not.',
                              jsonSchemaExamples: [false],
                            }),
                            stringId: Schema.String.annotate({
                              description: 'String ID.',
                              jsonSchemaExamples: ['17'],
                            }),
                            template: Schema.String.annotate({
                              description: 'Template.',
                              jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                            }),
                            validator: Schema.NullOr(Schema.String).annotate({
                              description: 'Validator.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'Payment systems.',
                          jsonSchemaExamples: [
                            [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          ],
                        }),
                        payments: Schema.Array(Schema.Unknown).annotate({
                          description: 'Payments.',
                          jsonSchemaExamples: [[]],
                        }),
                      }).annotate({
                        description: 'Payment options.',
                        jsonSchemaExamples: [
                          {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                        ],
                      }),
                      Price: Schema.Number.annotate({
                        description: 'Price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PriceValidUntil: Schema.String.annotate({
                        description: 'Price of the product valid until a certain date.',
                        jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                      }),
                      PriceWithoutDiscount: Schema.Number.annotate({
                        description: 'Price of the product without discount.',
                        jsonSchemaExamples: [42],
                      }),
                      RewardValue: Schema.Number.annotate({
                        description: 'Reward value of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Trade policy which the product is contained.',
                        jsonSchemaExamples: [0],
                      }),
                      Tax: Schema.Number.annotate({
                        description: 'Tax of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      Teasers: Schema.Array(Schema.Unknown).annotate({
                        description: 'Teasers.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'AKA Commertial Condition.',
                      jsonSchemaExamples: [
                        {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                      ],
                    }),
                    sellerDefault: Schema.Boolean.annotate({
                      description: 'If the seller is default or not.',
                      jsonSchemaExamples: [true],
                    }),
                    sellerId: Schema.String.annotate({
                      description: 'SKU seller ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                    sellerName: Schema.String.annotate({
                      description: 'SKU seller name.',
                      jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of SKU sellers.',
                  jsonSchemaExamples: [
                    [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  ],
                }),
                unitMultiplier: Schema.Number.annotate({
                  description:
                    'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                  jsonSchemaExamples: [1],
                }),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              }),
            ).annotate({
              description: 'Array containing the product SKU general information.',
              jsonSchemaExamples: [
                [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              ],
            }),
            link: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: [
                'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
              ],
            }),
            linkText: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
            }),
            metaTagDescription: Schema.String.annotate({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              jsonSchemaExamples: ['Category for Beers'],
            }),
            productClusters: Schema.Struct({}).annotate({
              description: "Product clusters' IDs and names.",
              jsonSchemaExamples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
            productId: Schema.String.annotate({
              description: 'Product unique identifier.',
              jsonSchemaExamples: ['35'],
            }),
            productName: Schema.String.annotate({
              description: 'Product name.',
              jsonSchemaExamples: ['Kit de Hoegaarden'],
            }),
            productReference: Schema.String.annotate({
              description: 'Product reference.',
              jsonSchemaExamples: ['000806'],
            }),
            productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Product reference ID.',
              jsonSchemaExamples: [1234],
            }),
            productTitle: Schema.String.annotate({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
            }),
            releaseDate: Schema.String.annotate({
              description: 'Product release date.',
              jsonSchemaExamples: ['2020-10-07T00:00:00'],
            }),
            searchableClusters: Schema.Struct({}).annotate({
              description: 'Searchable clusters IDs and names',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    ),
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            allSpecifications: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification.',
                jsonSchemaExamples: ['Percentual'],
              }),
            ).annotate({
              description: "Array of the product's specifications.",
              jsonSchemaExamples: [['Percentuals', 'Percentual']],
            }),
            allSpecificationsGroups: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification group',
                jsonSchemaExamples: ['Teste da Api2'],
              }),
            ).annotate({
              description: "Array of the product's specifications groups.",
              jsonSchemaExamples: [['Total', 'Teste da Api2']],
            }),
            brand: Schema.String.annotate({
              description: 'Brand name.',
              jsonSchemaExamples: ['Hoegaarden'],
            }),
            brandId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Product brand ID.',
              jsonSchemaExamples: [2000004],
            }),
            brandImageUrl: Schema.String.annotate({
              description: "Product's brand image URL.",
              jsonSchemaExamples: [
                'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
              ],
            }),
            categories: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories URLs.",
              jsonSchemaExamples: [['/Beers Beers Mesmo/']],
            }),
            categoriesIds: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories IDs.",
              jsonSchemaExamples: [['/1/']],
            }),
            categoryId: Schema.String.annotate({
              description: 'Product category ID.',
              jsonSchemaExamples: ['1'],
            }),
            clusterHighlights: Schema.Struct({}).annotate({
              description: 'Cluster highlight ID and name.',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
            description: Schema.NullOr(Schema.String).annotate({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              jsonSchemaExamples: ['Description example'],
            }),
            items: Schema.Array(
              Schema.Struct({
                Videos: Schema.Array(Schema.Unknown).annotate({
                  description: 'Videos.',
                  jsonSchemaExamples: [[]],
                }),
                complementName: Schema.String.annotate({
                  description: 'SKU complement name.',
                  jsonSchemaExamples: ['Complement name'],
                }),
                ean: Schema.String.annotate({
                  description:
                    'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                  jsonSchemaExamples: ['12345567'],
                }),
                estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                  description: 'Estimated date arrival.',
                  jsonSchemaExamples: [''],
                }),
                images: Schema.Array(
                  Schema.Struct({
                    imageId: Schema.String.annotate({
                      description: 'Image ID.',
                      jsonSchemaExamples: ['155489'],
                    }),
                    imageLabel: Schema.String.annotate({
                      description: 'Image label.',
                      jsonSchemaExamples: ['Label test'],
                    }),
                    imageLastModified: Schema.String.annotate({
                      description: 'Date and time of the last update of the image.',
                      jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                    }),
                    imageTag: Schema.String.annotate({
                      description: 'Image tag.',
                      jsonSchemaExamples: [
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      ],
                    }),
                    imageText: Schema.NullOr(Schema.String).annotate({
                      description: 'Image text.',
                      jsonSchemaExamples: ['hoegaarden-kit'],
                    }),
                    imageUrl: Schema.String.annotate({
                      description: 'Image URL.',
                      jsonSchemaExamples: [
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      ],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of information about the SKU image.',
                  jsonSchemaExamples: [
                    [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  ],
                }),
                isKit: Schema.Boolean.annotate({
                  description: 'If the SKU is part of a kit.',
                  jsonSchemaExamples: [true],
                }),
                itemId: Schema.String.annotate({
                  description: 'SKU ID.',
                  jsonSchemaExamples: ['310118469'],
                }),
                kitItems: Schema.Array(
                  Schema.Struct({
                    amount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Amount of the SKU component in the kit.',
                      jsonSchemaExamples: [6],
                    }),
                    itemId: Schema.String.annotate({
                      description: 'SKU kit component ID.',
                      jsonSchemaExamples: ['310118466'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
                ).annotate({
                  description: 'Array with information of SKUs components from a Kit.',
                  jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
                }),
                measurementUnit: Schema.String.annotate({
                  description:
                    "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                  jsonSchemaExamples: ['un'],
                }),
                modalType: Schema.NullOr(Schema.String).annotate({
                  description: 'Modal Type.',
                  jsonSchemaExamples: ['Modal Type test'],
                }),
                name: Schema.String.annotate({
                  description: 'SKU name.',
                  jsonSchemaExamples: ['Kit com 6'],
                }),
                nameComplete: Schema.String.annotate({
                  description: 'SKU complete name.',
                  jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
                }),
                referenceId: Schema.Array(
                  Schema.Struct({
                    Key: Schema.String.annotate({
                      description: 'Reference Code.',
                      jsonSchemaExamples: ['RefId'],
                    }),
                    Value: Schema.String.annotate({
                      description:
                        'Unique reference code used internally for organizational purposes.',
                      jsonSchemaExamples: ['000806'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
                ).annotate({
                  description: 'Reference code ID.',
                  jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
                }),
                sellers: Schema.Array(
                  Schema.Struct({
                    addToCartLink: Schema.String.annotate({
                      description: 'URL to add the product to the cart.',
                      jsonSchemaExamples: [
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      ],
                    }),
                    commertialOffer: Schema.Struct({
                      AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Use the `IsAvailable` field instead.',
                        jsonSchemaExamples: [16],
                      }),
                      BuyTogether: Schema.Array(Schema.Unknown).annotate({
                        description:
                          'Array of other products that can be bought together with the product in question.',
                        jsonSchemaExamples: [[]],
                      }),
                      CacheVersionUsedToCallCheckout: Schema.String.annotate({
                        description: 'Cache version used to call checkout.',
                        jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                      }),
                      DeliverySlaSamples: Schema.Array(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [null],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ).annotate({
                        description: 'Delivery SLA samples.',
                        jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                      }),
                      DeliverySlaSamplesPerRegion: Schema.Struct({
                        '0': Schema.optionalKey(
                          Schema.Struct({
                            DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                              description: 'Delivery SLA per types.',
                              jsonSchemaExamples: [[]],
                            }),
                            Region: Schema.NullOr(Schema.String).annotate({
                              description: 'Region.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            description: 'Delivery SLA ID.',
                            jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          }),
                        ),
                      }).annotate({
                        description: 'Delivery SLA samples per region.',
                        jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                      }),
                      DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                        description: 'Discount hightlight.',
                        jsonSchemaExamples: [[]],
                      }),
                      GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                        description: 'Get info error message.',
                        jsonSchemaExamples: [null],
                      }),
                      GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                        description: 'Array of SKU gifts IDs.',
                        jsonSchemaExamples: [[]],
                      }),
                      Installments: Schema.Array(
                        Schema.Struct({
                          InterestRate: Schema.Number.annotate({
                            description: 'Interest rate of the installment.',
                            jsonSchemaExamples: [0],
                          }),
                          Name: Schema.String.annotate({
                            description: 'Name of the installment.',
                            jsonSchemaExamples: ['Visa à vista'],
                          }),
                          NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of the installment.',
                            jsonSchemaExamples: [1],
                          }),
                          PaymentSystemGroupName: Schema.String.annotate({
                            description: 'Payment system group name of the installment.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          PaymentSystemName: Schema.String.annotate({
                            description: 'Payment system name of the installment.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          TotalValuePlusInterestRate: Schema.Number.annotate({
                            description: 'Total value plus interest rate of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                          Value: Schema.Number.annotate({
                            description: 'Value of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Installments options.',
                        jsonSchemaExamples: [
                          [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                          ],
                        ],
                      }),
                      IsAvailable: Schema.Boolean.annotate({
                        description: 'If the product is available or not.',
                        jsonSchemaExamples: [true],
                      }),
                      ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                        description: 'Item metadata attachment.',
                        jsonSchemaExamples: [[]],
                      }),
                      ListPrice: Schema.Number.annotate({
                        description: 'List price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PaymentOptions: Schema.Struct({
                        availableAccounts: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available accounts.',
                          jsonSchemaExamples: [[]],
                        }),
                        availableTokens: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available tokens.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCardMessages.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCards: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCards.',
                          jsonSchemaExamples: [[]],
                        }),
                        installmentOptions: Schema.Array(
                          Schema.Struct({
                            bin: Schema.NullOr(Schema.String).annotate({
                              description: 'Bin.',
                              jsonSchemaExamples: [null],
                            }),
                            installments: Schema.Array(
                              Schema.Struct({
                                count: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Count.',
                                  jsonSchemaExamples: [1],
                                }),
                                hasInterestRate: Schema.Boolean.annotate({
                                  description: 'Has interest rate.',
                                  jsonSchemaExamples: [false],
                                }),
                                interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Interest rate.',
                                  jsonSchemaExamples: [0],
                                }),
                                sellerMerchantInstallments: Schema.Array(
                                  Schema.Struct({
                                    count: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Count.',
                                      jsonSchemaExamples: [1],
                                    }),
                                    hasInterestRate: Schema.Boolean.annotate({
                                      description: 'Has interest rate.',
                                      jsonSchemaExamples: [false],
                                    }),
                                    id: Schema.String.annotate({
                                      description: 'ID.',
                                      jsonSchemaExamples: ['MERCH'],
                                    }),
                                    interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Interest rate.',
                                      jsonSchemaExamples: [0],
                                    }),
                                    total: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Total.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                    value: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Value.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                  }).annotate({
                                    jsonSchemaExamples: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  }),
                                ).annotate({
                                  description: 'Seller merchant installments.',
                                  jsonSchemaExamples: [
                                    [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  ],
                                }),
                                total: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Total.',
                                  jsonSchemaExamples: [4200],
                                }),
                                value: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Value.',
                                  jsonSchemaExamples: [4200],
                                }),
                              }).annotate({
                                jsonSchemaExamples: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                              }),
                            ).annotate({
                              description: 'Installments.',
                              jsonSchemaExamples: [
                                [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                ],
                              ],
                            }),
                            paymentGroupName: Schema.String.annotate({
                              description: 'Payment group name.',
                              jsonSchemaExamples: ['creditCardPaymentGroup'],
                            }),
                            paymentName: Schema.String.annotate({
                              description: 'Payment name.',
                              jsonSchemaExamples: ['Visa'],
                            }),
                            paymentSystem: Schema.String.annotate({
                              description: 'Payment system.',
                              jsonSchemaExamples: ['2'],
                            }),
                            value: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value.',
                              jsonSchemaExamples: [4200],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'installment options.',
                          jsonSchemaExamples: [
                            [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                          ],
                        }),
                        paymentSystems: Schema.Array(
                          Schema.Struct({
                            availablePayments: Schema.NullOr(Schema.String).annotate({
                              description: 'Available payments.',
                              jsonSchemaExamples: [''],
                            }),
                            description: Schema.NullOr(Schema.String).annotate({
                              description: 'Description.',
                              jsonSchemaExamples: [''],
                            }),
                            dueDate: Schema.String.annotate({
                              description: 'Due date.',
                              jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                            }),
                            groupName: Schema.String.annotate({
                              description: 'Group name.',
                              jsonSchemaExamples: ['promissoryPaymentGroup'],
                            }),
                            id: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'ID.',
                              jsonSchemaExamples: [17],
                            }),
                            isCustom: Schema.Boolean.annotate({
                              description: 'If is custom or not.',
                              jsonSchemaExamples: [false],
                            }),
                            name: Schema.String.annotate({
                              description: 'Name.',
                              jsonSchemaExamples: ['Promissory'],
                            }),
                            requiresAuthentication: Schema.Boolean.annotate({
                              description: 'If requires authentication.',
                              jsonSchemaExamples: [false],
                            }),
                            requiresDocument: Schema.Boolean.annotate({
                              description: 'If requires document or not.',
                              jsonSchemaExamples: [false],
                            }),
                            stringId: Schema.String.annotate({
                              description: 'String ID.',
                              jsonSchemaExamples: ['17'],
                            }),
                            template: Schema.String.annotate({
                              description: 'Template.',
                              jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                            }),
                            validator: Schema.NullOr(Schema.String).annotate({
                              description: 'Validator.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'Payment systems.',
                          jsonSchemaExamples: [
                            [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          ],
                        }),
                        payments: Schema.Array(Schema.Unknown).annotate({
                          description: 'Payments.',
                          jsonSchemaExamples: [[]],
                        }),
                      }).annotate({
                        description: 'Payment options.',
                        jsonSchemaExamples: [
                          {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                        ],
                      }),
                      Price: Schema.Number.annotate({
                        description: 'Price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PriceValidUntil: Schema.String.annotate({
                        description: 'Price of the product valid until a certain date.',
                        jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                      }),
                      PriceWithoutDiscount: Schema.Number.annotate({
                        description: 'Price of the product without discount.',
                        jsonSchemaExamples: [42],
                      }),
                      RewardValue: Schema.Number.annotate({
                        description: 'Reward value of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Trade policy which the product is contained.',
                        jsonSchemaExamples: [0],
                      }),
                      Tax: Schema.Number.annotate({
                        description: 'Tax of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      Teasers: Schema.Array(Schema.Unknown).annotate({
                        description: 'Teasers.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'AKA Commertial Condition.',
                      jsonSchemaExamples: [
                        {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                      ],
                    }),
                    sellerDefault: Schema.Boolean.annotate({
                      description: 'If the seller is default or not.',
                      jsonSchemaExamples: [true],
                    }),
                    sellerId: Schema.String.annotate({
                      description: 'SKU seller ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                    sellerName: Schema.String.annotate({
                      description: 'SKU seller name.',
                      jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of SKU sellers.',
                  jsonSchemaExamples: [
                    [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  ],
                }),
                unitMultiplier: Schema.Number.annotate({
                  description:
                    'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                  jsonSchemaExamples: [1],
                }),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              }),
            ).annotate({
              description: 'Array containing the product SKU general information.',
              jsonSchemaExamples: [
                [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              ],
            }),
            link: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: [
                'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
              ],
            }),
            linkText: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
            }),
            metaTagDescription: Schema.String.annotate({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              jsonSchemaExamples: ['Category for Beers'],
            }),
            productClusters: Schema.Struct({}).annotate({
              description: "Product clusters' IDs and names.",
              jsonSchemaExamples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
            productId: Schema.String.annotate({
              description: 'Product unique identifier.',
              jsonSchemaExamples: ['35'],
            }),
            productName: Schema.String.annotate({
              description: 'Product name.',
              jsonSchemaExamples: ['Kit de Hoegaarden'],
            }),
            productReference: Schema.String.annotate({
              description: 'Product reference.',
              jsonSchemaExamples: ['000806'],
            }),
            productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Product reference ID.',
              jsonSchemaExamples: [1234],
            }),
            productTitle: Schema.String.annotate({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
            }),
            releaseDate: Schema.String.annotate({
              description: 'Product release date.',
              jsonSchemaExamples: ['2020-10-07T00:00:00'],
            }),
            searchableClusters: Schema.Struct({}).annotate({
              description: 'Searchable clusters IDs and names',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    ),
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            allSpecifications: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification.',
                jsonSchemaExamples: ['Percentual'],
              }),
            ).annotate({
              description: "Array of the product's specifications.",
              jsonSchemaExamples: [['Percentuals', 'Percentual']],
            }),
            allSpecificationsGroups: Schema.Array(
              Schema.String.annotate({
                description: 'Product specification group',
                jsonSchemaExamples: ['Teste da Api2'],
              }),
            ).annotate({
              description: "Array of the product's specifications groups.",
              jsonSchemaExamples: [['Total', 'Teste da Api2']],
            }),
            brand: Schema.String.annotate({
              description: 'Brand name.',
              jsonSchemaExamples: ['Hoegaarden'],
            }),
            brandId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Product brand ID.',
              jsonSchemaExamples: [2000004],
            }),
            brandImageUrl: Schema.String.annotate({
              description: "Product's brand image URL.",
              jsonSchemaExamples: [
                'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
              ],
            }),
            categories: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories URLs.",
              jsonSchemaExamples: [['/Beers Beers Mesmo/']],
            }),
            categoriesIds: Schema.Array(Schema.Unknown).annotate({
              description: "Array of the product's categories IDs.",
              jsonSchemaExamples: [['/1/']],
            }),
            categoryId: Schema.String.annotate({
              description: 'Product category ID.',
              jsonSchemaExamples: ['1'],
            }),
            clusterHighlights: Schema.Struct({}).annotate({
              description: 'Cluster highlight ID and name.',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
            description: Schema.NullOr(Schema.String).annotate({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              jsonSchemaExamples: ['Description example'],
            }),
            items: Schema.Array(
              Schema.Struct({
                Videos: Schema.Array(Schema.Unknown).annotate({
                  description: 'Videos.',
                  jsonSchemaExamples: [[]],
                }),
                complementName: Schema.String.annotate({
                  description: 'SKU complement name.',
                  jsonSchemaExamples: ['Complement name'],
                }),
                ean: Schema.String.annotate({
                  description:
                    'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                  jsonSchemaExamples: ['12345567'],
                }),
                estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                  description: 'Estimated date arrival.',
                  jsonSchemaExamples: [''],
                }),
                images: Schema.Array(
                  Schema.Struct({
                    imageId: Schema.String.annotate({
                      description: 'Image ID.',
                      jsonSchemaExamples: ['155489'],
                    }),
                    imageLabel: Schema.String.annotate({
                      description: 'Image label.',
                      jsonSchemaExamples: ['Label test'],
                    }),
                    imageLastModified: Schema.String.annotate({
                      description: 'Date and time of the last update of the image.',
                      jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                    }),
                    imageTag: Schema.String.annotate({
                      description: 'Image tag.',
                      jsonSchemaExamples: [
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      ],
                    }),
                    imageText: Schema.NullOr(Schema.String).annotate({
                      description: 'Image text.',
                      jsonSchemaExamples: ['hoegaarden-kit'],
                    }),
                    imageUrl: Schema.String.annotate({
                      description: 'Image URL.',
                      jsonSchemaExamples: [
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      ],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of information about the SKU image.',
                  jsonSchemaExamples: [
                    [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                  ],
                }),
                isKit: Schema.Boolean.annotate({
                  description: 'If the SKU is part of a kit.',
                  jsonSchemaExamples: [true],
                }),
                itemId: Schema.String.annotate({
                  description: 'SKU ID.',
                  jsonSchemaExamples: ['310118469'],
                }),
                kitItems: Schema.Array(
                  Schema.Struct({
                    amount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Amount of the SKU component in the kit.',
                      jsonSchemaExamples: [6],
                    }),
                    itemId: Schema.String.annotate({
                      description: 'SKU kit component ID.',
                      jsonSchemaExamples: ['310118466'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
                ).annotate({
                  description: 'Array with information of SKUs components from a Kit.',
                  jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
                }),
                measurementUnit: Schema.String.annotate({
                  description:
                    "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                  jsonSchemaExamples: ['un'],
                }),
                modalType: Schema.NullOr(Schema.String).annotate({
                  description: 'Modal Type.',
                  jsonSchemaExamples: ['Modal Type test'],
                }),
                name: Schema.String.annotate({
                  description: 'SKU name.',
                  jsonSchemaExamples: ['Kit com 6'],
                }),
                nameComplete: Schema.String.annotate({
                  description: 'SKU complete name.',
                  jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
                }),
                referenceId: Schema.Array(
                  Schema.Struct({
                    Key: Schema.String.annotate({
                      description: 'Reference Code.',
                      jsonSchemaExamples: ['RefId'],
                    }),
                    Value: Schema.String.annotate({
                      description:
                        'Unique reference code used internally for organizational purposes.',
                      jsonSchemaExamples: ['000806'],
                    }),
                  }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
                ).annotate({
                  description: 'Reference code ID.',
                  jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
                }),
                sellers: Schema.Array(
                  Schema.Struct({
                    addToCartLink: Schema.String.annotate({
                      description: 'URL to add the product to the cart.',
                      jsonSchemaExamples: [
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      ],
                    }),
                    commertialOffer: Schema.Struct({
                      AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Use the `IsAvailable` field instead.',
                        jsonSchemaExamples: [16],
                      }),
                      BuyTogether: Schema.Array(Schema.Unknown).annotate({
                        description:
                          'Array of other products that can be bought together with the product in question.',
                        jsonSchemaExamples: [[]],
                      }),
                      CacheVersionUsedToCallCheckout: Schema.String.annotate({
                        description: 'Cache version used to call checkout.',
                        jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                      }),
                      DeliverySlaSamples: Schema.Array(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [null],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ).annotate({
                        description: 'Delivery SLA samples.',
                        jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                      }),
                      DeliverySlaSamplesPerRegion: Schema.Struct({
                        '0': Schema.optionalKey(
                          Schema.Struct({
                            DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                              description: 'Delivery SLA per types.',
                              jsonSchemaExamples: [[]],
                            }),
                            Region: Schema.NullOr(Schema.String).annotate({
                              description: 'Region.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            description: 'Delivery SLA ID.',
                            jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          }),
                        ),
                      }).annotate({
                        description: 'Delivery SLA samples per region.',
                        jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                      }),
                      DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                        description: 'Discount hightlight.',
                        jsonSchemaExamples: [[]],
                      }),
                      GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                        description: 'Get info error message.',
                        jsonSchemaExamples: [null],
                      }),
                      GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                        description: 'Array of SKU gifts IDs.',
                        jsonSchemaExamples: [[]],
                      }),
                      Installments: Schema.Array(
                        Schema.Struct({
                          InterestRate: Schema.Number.annotate({
                            description: 'Interest rate of the installment.',
                            jsonSchemaExamples: [0],
                          }),
                          Name: Schema.String.annotate({
                            description: 'Name of the installment.',
                            jsonSchemaExamples: ['Visa à vista'],
                          }),
                          NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of the installment.',
                            jsonSchemaExamples: [1],
                          }),
                          PaymentSystemGroupName: Schema.String.annotate({
                            description: 'Payment system group name of the installment.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          PaymentSystemName: Schema.String.annotate({
                            description: 'Payment system name of the installment.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          TotalValuePlusInterestRate: Schema.Number.annotate({
                            description: 'Total value plus interest rate of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                          Value: Schema.Number.annotate({
                            description: 'Value of the installment.',
                            jsonSchemaExamples: [42],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Installments options.',
                        jsonSchemaExamples: [
                          [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                          ],
                        ],
                      }),
                      IsAvailable: Schema.Boolean.annotate({
                        description: 'If the product is available or not.',
                        jsonSchemaExamples: [true],
                      }),
                      ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                        description: 'Item metadata attachment.',
                        jsonSchemaExamples: [[]],
                      }),
                      ListPrice: Schema.Number.annotate({
                        description: 'List price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PaymentOptions: Schema.Struct({
                        availableAccounts: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available accounts.',
                          jsonSchemaExamples: [[]],
                        }),
                        availableTokens: Schema.Array(Schema.Unknown).annotate({
                          description: 'Available tokens.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCardMessages.',
                          jsonSchemaExamples: [[]],
                        }),
                        giftCards: Schema.Array(Schema.Unknown).annotate({
                          description: 'GiftCards.',
                          jsonSchemaExamples: [[]],
                        }),
                        installmentOptions: Schema.Array(
                          Schema.Struct({
                            bin: Schema.NullOr(Schema.String).annotate({
                              description: 'Bin.',
                              jsonSchemaExamples: [null],
                            }),
                            installments: Schema.Array(
                              Schema.Struct({
                                count: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Count.',
                                  jsonSchemaExamples: [1],
                                }),
                                hasInterestRate: Schema.Boolean.annotate({
                                  description: 'Has interest rate.',
                                  jsonSchemaExamples: [false],
                                }),
                                interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Interest rate.',
                                  jsonSchemaExamples: [0],
                                }),
                                sellerMerchantInstallments: Schema.Array(
                                  Schema.Struct({
                                    count: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Count.',
                                      jsonSchemaExamples: [1],
                                    }),
                                    hasInterestRate: Schema.Boolean.annotate({
                                      description: 'Has interest rate.',
                                      jsonSchemaExamples: [false],
                                    }),
                                    id: Schema.String.annotate({
                                      description: 'ID.',
                                      jsonSchemaExamples: ['MERCH'],
                                    }),
                                    interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Interest rate.',
                                      jsonSchemaExamples: [0],
                                    }),
                                    total: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Total.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                    value: Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Value.',
                                      jsonSchemaExamples: [4200],
                                    }),
                                  }).annotate({
                                    jsonSchemaExamples: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  }),
                                ).annotate({
                                  description: 'Seller merchant installments.',
                                  jsonSchemaExamples: [
                                    [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                  ],
                                }),
                                total: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Total.',
                                  jsonSchemaExamples: [4200],
                                }),
                                value: Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Value.',
                                  jsonSchemaExamples: [4200],
                                }),
                              }).annotate({
                                jsonSchemaExamples: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                              }),
                            ).annotate({
                              description: 'Installments.',
                              jsonSchemaExamples: [
                                [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                ],
                              ],
                            }),
                            paymentGroupName: Schema.String.annotate({
                              description: 'Payment group name.',
                              jsonSchemaExamples: ['creditCardPaymentGroup'],
                            }),
                            paymentName: Schema.String.annotate({
                              description: 'Payment name.',
                              jsonSchemaExamples: ['Visa'],
                            }),
                            paymentSystem: Schema.String.annotate({
                              description: 'Payment system.',
                              jsonSchemaExamples: ['2'],
                            }),
                            value: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value.',
                              jsonSchemaExamples: [4200],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'installment options.',
                          jsonSchemaExamples: [
                            [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                          ],
                        }),
                        paymentSystems: Schema.Array(
                          Schema.Struct({
                            availablePayments: Schema.NullOr(Schema.String).annotate({
                              description: 'Available payments.',
                              jsonSchemaExamples: [''],
                            }),
                            description: Schema.NullOr(Schema.String).annotate({
                              description: 'Description.',
                              jsonSchemaExamples: [''],
                            }),
                            dueDate: Schema.String.annotate({
                              description: 'Due date.',
                              jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                            }),
                            groupName: Schema.String.annotate({
                              description: 'Group name.',
                              jsonSchemaExamples: ['promissoryPaymentGroup'],
                            }),
                            id: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'ID.',
                              jsonSchemaExamples: [17],
                            }),
                            isCustom: Schema.Boolean.annotate({
                              description: 'If is custom or not.',
                              jsonSchemaExamples: [false],
                            }),
                            name: Schema.String.annotate({
                              description: 'Name.',
                              jsonSchemaExamples: ['Promissory'],
                            }),
                            requiresAuthentication: Schema.Boolean.annotate({
                              description: 'If requires authentication.',
                              jsonSchemaExamples: [false],
                            }),
                            requiresDocument: Schema.Boolean.annotate({
                              description: 'If requires document or not.',
                              jsonSchemaExamples: [false],
                            }),
                            stringId: Schema.String.annotate({
                              description: 'String ID.',
                              jsonSchemaExamples: ['17'],
                            }),
                            template: Schema.String.annotate({
                              description: 'Template.',
                              jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                            }),
                            validator: Schema.NullOr(Schema.String).annotate({
                              description: 'Validator.',
                              jsonSchemaExamples: [''],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          }),
                        ).annotate({
                          description: 'Payment systems.',
                          jsonSchemaExamples: [
                            [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                          ],
                        }),
                        payments: Schema.Array(Schema.Unknown).annotate({
                          description: 'Payments.',
                          jsonSchemaExamples: [[]],
                        }),
                      }).annotate({
                        description: 'Payment options.',
                        jsonSchemaExamples: [
                          {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                        ],
                      }),
                      Price: Schema.Number.annotate({
                        description: 'Price of the product.',
                        jsonSchemaExamples: [42],
                      }),
                      PriceValidUntil: Schema.String.annotate({
                        description: 'Price of the product valid until a certain date.',
                        jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                      }),
                      PriceWithoutDiscount: Schema.Number.annotate({
                        description: 'Price of the product without discount.',
                        jsonSchemaExamples: [42],
                      }),
                      RewardValue: Schema.Number.annotate({
                        description: 'Reward value of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Trade policy which the product is contained.',
                        jsonSchemaExamples: [0],
                      }),
                      Tax: Schema.Number.annotate({
                        description: 'Tax of the product.',
                        jsonSchemaExamples: [0],
                      }),
                      Teasers: Schema.Array(Schema.Unknown).annotate({
                        description: 'Teasers.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'AKA Commertial Condition.',
                      jsonSchemaExamples: [
                        {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                      ],
                    }),
                    sellerDefault: Schema.Boolean.annotate({
                      description: 'If the seller is default or not.',
                      jsonSchemaExamples: [true],
                    }),
                    sellerId: Schema.String.annotate({
                      description: 'SKU seller ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                    sellerName: Schema.String.annotate({
                      description: 'SKU seller name.',
                      jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  }),
                ).annotate({
                  description: 'Array of SKU sellers.',
                  jsonSchemaExamples: [
                    [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                  ],
                }),
                unitMultiplier: Schema.Number.annotate({
                  description:
                    'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                  jsonSchemaExamples: [1],
                }),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              }),
            ).annotate({
              description: 'Array containing the product SKU general information.',
              jsonSchemaExamples: [
                [
                  {
                    Videos: [],
                    complementName: '',
                    ean: '',
                    estimatedDateArrival: null,
                    images: [
                      {
                        imageId: '155489',
                        imageLabel: '',
                        imageLastModified: '2020-10-07T12:49:27.5800000Z',
                        imageTag:
                          '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                        imageText: 'hoegaarden-kit',
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                      },
                    ],
                    isKit: true,
                    itemId: '310118469',
                    kitItems: [{ amount: 6, itemId: '310118466' }],
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Kit com 6',
                    nameComplete: 'Kit de Hoegaarden Kit com 6',
                    referenceId: [{ Key: 'RefId', Value: '000806' }],
                    sellers: [
                      {
                        addToCartLink:
                          'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                        commertialOffer: {
                          AvailableQuantity: 16,
                          BuyTogether: [],
                          CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                          DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                          DeliverySlaSamplesPerRegion: {
                            '0': { DeliverySlaPerTypes: [], Region: null },
                          },
                          DiscountHighLight: [],
                          GetInfoErrorMessage: null,
                          GiftSkuIds: [],
                          Installments: [
                            {
                              InterestRate: 0,
                              Name: 'Visa à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 2 vezes sem juros',
                              NumberOfInstallments: 2,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 21,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 3 vezes sem juros',
                              NumberOfInstallments: 3,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 14,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Visa 4 vezes sem juros',
                              NumberOfInstallments: 4,
                              PaymentSystemGroupName: 'creditCardPaymentGroup',
                              PaymentSystemName: 'Visa',
                              TotalValuePlusInterestRate: 42,
                              Value: 10.5,
                            },
                            {
                              InterestRate: 0,
                              Name: 'Promissory à vista',
                              NumberOfInstallments: 1,
                              PaymentSystemGroupName: 'promissoryPaymentGroup',
                              PaymentSystemName: 'Promissory',
                              TotalValuePlusInterestRate: 42,
                              Value: 42,
                            },
                          ],
                          IsAvailable: true,
                          ItemMetadataAttachment: [],
                          ListPrice: 42,
                          PaymentOptions: {
                            availableAccounts: [],
                            availableTokens: [],
                            giftCardMessages: [],
                            giftCards: [],
                            installmentOptions: [
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                  {
                                    count: 2,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 2100,
                                      },
                                    ],
                                    total: 4200,
                                    value: 2100,
                                  },
                                  {
                                    count: 3,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1400,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1400,
                                  },
                                  {
                                    count: 4,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    total: 4200,
                                    value: 1050,
                                  },
                                ],
                                paymentGroupName: 'creditCardPaymentGroup',
                                paymentName: 'Visa',
                                paymentSystem: '2',
                                value: 4200,
                              },
                              {
                                bin: null,
                                installments: [
                                  {
                                    count: 1,
                                    hasInterestRate: false,
                                    interestRate: 0,
                                    sellerMerchantInstallments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        id: 'MERCH',
                                        interestRate: 0,
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    total: 4200,
                                    value: 4200,
                                  },
                                ],
                                paymentGroupName: 'promissoryPaymentGroup',
                                paymentName: 'Promissory',
                                paymentSystem: '17',
                                value: 4200,
                              },
                            ],
                            paymentSystems: [
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'promissoryPaymentGroup',
                                id: 17,
                                isCustom: false,
                                name: 'Promissory',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '17',
                                template: 'promissoryPaymentGroup-template',
                                validator: null,
                              },
                              {
                                availablePayments: null,
                                description: null,
                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                groupName: 'creditCardPaymentGroup',
                                id: 2,
                                isCustom: false,
                                name: 'Visa',
                                requiresAuthentication: false,
                                requiresDocument: false,
                                stringId: '2',
                                template: 'creditCardPaymentGroup-template',
                                validator: null,
                              },
                            ],
                            payments: [],
                          },
                          Price: 42,
                          PriceValidUntil: '4000-01-01T03:00:00Z',
                          PriceWithoutDiscount: 42,
                          RewardValue: 0,
                          SaleChannel: 0,
                          Tax: 0,
                          Teasers: [],
                        },
                        sellerDefault: true,
                        sellerId: '1',
                        sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                      },
                    ],
                    unitMultiplier: 1,
                  },
                ],
              ],
            }),
            link: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: [
                'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
              ],
            }),
            linkText: Schema.String.annotate({
              description: 'Product URL.',
              jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
            }),
            metaTagDescription: Schema.String.annotate({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              jsonSchemaExamples: ['Category for Beers'],
            }),
            productClusters: Schema.Struct({}).annotate({
              description: "Product clusters' IDs and names.",
              jsonSchemaExamples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
            productId: Schema.String.annotate({
              description: 'Product unique identifier.',
              jsonSchemaExamples: ['35'],
            }),
            productName: Schema.String.annotate({
              description: 'Product name.',
              jsonSchemaExamples: ['Kit de Hoegaarden'],
            }),
            productReference: Schema.String.annotate({
              description: 'Product reference.',
              jsonSchemaExamples: ['000806'],
            }),
            productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Product reference ID.',
              jsonSchemaExamples: [1234],
            }),
            productTitle: Schema.String.annotate({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
            }),
            releaseDate: Schema.String.annotate({
              description: 'Product release date.',
              jsonSchemaExamples: ['2020-10-07T00:00:00'],
            }),
            searchableClusters: Schema.Struct({}).annotate({
              description: 'Searchable clusters IDs and names',
              jsonSchemaExamples: [{ '138': 'teste2' }],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    ),
  })

export const getApiCatalogSystemPubProductsOffersProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['3'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        EanId: Schema.String.annotate({
          description:
            'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
          jsonSchemaExamples: ['272727'],
        }),
        IsActive: Schema.Boolean.annotate({
          description: 'If the SKU is active or not.',
          jsonSchemaExamples: [true],
        }),
        LastModified: Schema.String.annotate({
          description: 'Time that the offer was last modified.',
          jsonSchemaExamples: ['2021-07-06T19:13:45.831483'],
        }),
        MainImage: Schema.Struct({
          ImageId: Schema.String.annotate({
            description: 'Unique identifier of the association of the Image to the SKU.',
            jsonSchemaExamples: ['172754'],
          }),
          ImageLabel: Schema.NullOr(Schema.String).annotate({
            description: 'Image Label.',
            jsonSchemaExamples: [''],
          }),
          ImagePath: Schema.String.annotate({
            description: 'Image file path.',
            jsonSchemaExamples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
          }),
          ImageTag: Schema.String.annotate({
            description: 'Image HTML tag.',
            jsonSchemaExamples: [
              '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
            ],
          }),
          ImageText: Schema.NullOr(Schema.String).annotate({
            description: 'General text of the image.',
            jsonSchemaExamples: [''],
          }),
          IsMain: Schema.Boolean.annotate({
            description: 'If the image is the main image of the SKU or not.',
            jsonSchemaExamples: [true],
          }),
          IsZoomSize: Schema.Boolean.annotate({
            description: 'If the image has zoom applied.',
            jsonSchemaExamples: [false],
          }),
          LastModified: Schema.String.annotate({
            description: 'Time that the image was last modified.',
            jsonSchemaExamples: ['2021-03-24T15:37:24.877'],
          }),
        }).annotate({
          description: 'General information of the main image of the SKU.',
          jsonSchemaExamples: [
            {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
          ],
        }),
        Name: Schema.String.annotate({ description: 'SKU name.', jsonSchemaExamples: ['Llf'] }),
        NameComplete: Schema.String.annotate({
          description: 'SKU complete name.',
          jsonSchemaExamples: ['Cacilds Llf'],
        }),
        Offers: Schema.Array(
          Schema.Struct({
            AvailableSalesChannels: Schema.NullOr(Schema.String).annotate({
              description: 'Trade policy that the SKU in contained.',
              jsonSchemaExamples: [''],
            }),
            OffersPerSalesChannel: Schema.Array(
              Schema.Struct({
                AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU available quantity.',
                  jsonSchemaExamples: [50],
                }),
                IsAvailable: Schema.Boolean.annotate({
                  description: 'If the SKU is available or not.',
                  jsonSchemaExamples: [true],
                }),
                ListPrice: Schema.Number.annotate({
                  description: 'SKU list price.',
                  jsonSchemaExamples: [200],
                }),
                Price: Schema.Number.annotate({
                  description: 'SKU price.',
                  jsonSchemaExamples: [200],
                }),
                PriceWithoutDiscount: Schema.Number.annotate({
                  description: 'SKU precie without discount.',
                  jsonSchemaExamples: [200],
                }),
                SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU trade policy.',
                  jsonSchemaExamples: [1],
                }),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                ],
              }),
            ).annotate({
              description: 'Offers per trade policy.',
              jsonSchemaExamples: [
                [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
              ],
            }),
            SellerId: Schema.String.annotate({
              description: 'Seller ID.',
              jsonSchemaExamples: ['1'],
            }),
            SellerSkuId: Schema.String.annotate({
              description: 'ID of the association of the SKU with the seller.',
              jsonSchemaExamples: ['5'],
            }),
          }).annotate({
            jsonSchemaExamples: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
          }),
        ).annotate({
          description: 'AKA Commertial Condition.',
          jsonSchemaExamples: [
            [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
          ],
        }),
        ProductId: Schema.String.annotate({
          description: 'Product ID.',
          jsonSchemaExamples: ['3'],
        }),
        RefId: Schema.String.annotate({
          description: 'Unique reference code used internally for organizational purposes.',
          jsonSchemaExamples: ['BIGHEROBML'],
        }),
        SkuId: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['5'] }),
      }).annotate({
        jsonSchemaExamples: [
          {
            EanId: '272727',
            IsActive: true,
            LastModified: '2021-07-06T19:13:45.831483',
            MainImage: {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
            Name: 'Llf',
            NameComplete: 'Cacilds Llf',
            Offers: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
            ProductId: '3',
            RefId: 'BIGHEROBML',
            SkuId: '5',
          },
        ],
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          {
            EanId: '272727',
            IsActive: true,
            LastModified: '2021-07-06T19:13:45.831483',
            MainImage: {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
            Name: 'Llf',
            NameComplete: 'Cacilds Llf',
            Offers: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
            ProductId: '3',
            RefId: 'BIGHEROBML',
            SkuId: '5',
          },
        ],
      ],
    }),
  ),
})

export const getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
      skuId: Schema.String.annotate({ jsonSchemaExamples: ['5'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        EanId: Schema.String.annotate({
          description:
            'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
          jsonSchemaExamples: ['272727'],
        }),
        IsActive: Schema.Boolean.annotate({
          description: 'If the SKU is active or not.',
          jsonSchemaExamples: [true],
        }),
        LastModified: Schema.String.annotate({
          description: 'Time that the offer was last modified.',
          jsonSchemaExamples: ['2021-07-06T19:13:45.831483'],
        }),
        MainImage: Schema.Struct({
          ImageId: Schema.String.annotate({
            description: 'Unique identifier of the association of the Image to the SKU.',
            jsonSchemaExamples: ['172754'],
          }),
          ImageLabel: Schema.NullOr(Schema.String).annotate({
            description: 'Image Label.',
            jsonSchemaExamples: [''],
          }),
          ImagePath: Schema.String.annotate({
            description: 'Image file path.',
            jsonSchemaExamples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
          }),
          ImageTag: Schema.String.annotate({
            description: 'Image HTML tag.',
            jsonSchemaExamples: [
              '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
            ],
          }),
          ImageText: Schema.NullOr(Schema.String).annotate({
            description: 'General text of the image.',
            jsonSchemaExamples: [''],
          }),
          IsMain: Schema.Boolean.annotate({
            description: 'If the image is the main image of the SKU or not.',
            jsonSchemaExamples: [true],
          }),
          IsZoomSize: Schema.Boolean.annotate({
            description: 'If the image has zoom applied.',
            jsonSchemaExamples: [false],
          }),
          LastModified: Schema.String.annotate({
            description: 'Time that the image was last modified.',
            jsonSchemaExamples: ['2021-03-24T15:37:24.877'],
          }),
        }).annotate({
          description: 'General information of the main image of the SKU.',
          jsonSchemaExamples: [
            {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
          ],
        }),
        Name: Schema.String.annotate({ description: 'SKU name.', jsonSchemaExamples: ['Llf'] }),
        NameComplete: Schema.String.annotate({
          description: 'SKU complete name.',
          jsonSchemaExamples: ['Cacilds Llf'],
        }),
        Offers: Schema.Array(
          Schema.Struct({
            AvailableSalesChannels: Schema.NullOr(Schema.String).annotate({
              description: 'Trade policy that the SKU in contained.',
              jsonSchemaExamples: [''],
            }),
            OffersPerSalesChannel: Schema.Array(
              Schema.Struct({
                AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU available quantity.',
                  jsonSchemaExamples: [50],
                }),
                IsAvailable: Schema.Boolean.annotate({
                  description: 'If the SKU is available or not.',
                  jsonSchemaExamples: [true],
                }),
                ListPrice: Schema.Number.annotate({
                  description: 'SKU list price.',
                  jsonSchemaExamples: [200],
                }),
                Price: Schema.Number.annotate({
                  description: 'SKU price.',
                  jsonSchemaExamples: [200],
                }),
                PriceWithoutDiscount: Schema.Number.annotate({
                  description: 'SKU precie without discount.',
                  jsonSchemaExamples: [200],
                }),
                SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU trade policy.',
                  jsonSchemaExamples: [1],
                }),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                ],
              }),
            ).annotate({
              description: 'Offers per trade policy.',
              jsonSchemaExamples: [
                [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
              ],
            }),
            SellerId: Schema.String.annotate({
              description: 'Seller ID.',
              jsonSchemaExamples: ['1'],
            }),
            SellerSkuId: Schema.String.annotate({
              description: 'ID of the association of the SKU with the seller.',
              jsonSchemaExamples: ['5'],
            }),
          }).annotate({
            jsonSchemaExamples: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
          }),
        ).annotate({
          description: 'AKA Commertial Condition.',
          jsonSchemaExamples: [
            [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
          ],
        }),
        ProductId: Schema.String.annotate({
          description: 'Product ID.',
          jsonSchemaExamples: ['3'],
        }),
        RefId: Schema.String.annotate({
          description: 'Unique reference code used internally for organizational purposes.',
          jsonSchemaExamples: ['BIGHEROBML'],
        }),
        SkuId: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['5'] }),
      }).annotate({
        jsonSchemaExamples: [
          {
            EanId: '272727',
            IsActive: true,
            LastModified: '2021-07-06T19:13:45.831483',
            MainImage: {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
            Name: 'Llf',
            NameComplete: 'Cacilds Llf',
            Offers: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
            ProductId: '3',
            RefId: 'BIGHEROBML',
            SkuId: '5',
          },
        ],
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          {
            EanId: '272727',
            IsActive: true,
            LastModified: '2021-07-06T19:13:45.831483',
            MainImage: {
              ImageId: '172754',
              ImageLabel: null,
              ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
              ImageTag:
                '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
              ImageText: null,
              IsMain: true,
              IsZoomSize: false,
              LastModified: '2021-03-24T15:37:24.877',
            },
            Name: 'Llf',
            NameComplete: 'Cacilds Llf',
            Offers: [
              {
                AvailableSalesChannels: null,
                OffersPerSalesChannel: [
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 1,
                  },
                  {
                    AvailableQuantity: 0,
                    IsAvailable: false,
                    ListPrice: 200,
                    Price: 200,
                    PriceWithoutDiscount: 200,
                    SaleChannel: 2,
                  },
                ],
                SellerId: '1',
                SellerSkuId: '5',
              },
            ],
            ProductId: '3',
            RefId: 'BIGHEROBML',
            SkuId: '5',
          },
        ],
      ],
    }),
  ),
})

export const getApiCatalogSystemPubProductsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      ft: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['television'] })),
      fq: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['C:/1000041/1000049/'] }),
      ),
      O: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OrderByNameASC'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          allSpecifications: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification.',
              jsonSchemaExamples: ['Percentual'],
            }),
          ).annotate({
            description: "Array of the product's specifications.",
            jsonSchemaExamples: [['Percentuals', 'Percentual']],
          }),
          allSpecificationsGroups: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification group',
              jsonSchemaExamples: ['Teste da Api2'],
            }),
          ).annotate({
            description: "Array of the product's specifications groups.",
            jsonSchemaExamples: [['Total', 'Teste da Api2']],
          }),
          brand: Schema.String.annotate({
            description: 'Brand name.',
            jsonSchemaExamples: ['Hoegaarden'],
          }),
          brandId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product brand ID.',
            jsonSchemaExamples: [2000004],
          }),
          brandImageUrl: Schema.String.annotate({
            description: "Product's brand image URL.",
            jsonSchemaExamples: [
              'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
            ],
          }),
          categories: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories URLs.",
            jsonSchemaExamples: [['/Beers Beers Mesmo/']],
          }),
          categoriesIds: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories IDs.",
            jsonSchemaExamples: [['/1/']],
          }),
          categoryId: Schema.String.annotate({
            description: 'Product category ID.',
            jsonSchemaExamples: ['1'],
          }),
          clusterHighlights: Schema.Struct({}).annotate({
            description: 'Cluster highlight ID and name.',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
          description: Schema.NullOr(Schema.String).annotate({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            jsonSchemaExamples: ['Description example'],
          }),
          items: Schema.Array(
            Schema.Struct({
              Videos: Schema.Array(Schema.Unknown).annotate({
                description: 'Videos.',
                jsonSchemaExamples: [[]],
              }),
              complementName: Schema.String.annotate({
                description: 'SKU complement name.',
                jsonSchemaExamples: ['Complement name'],
              }),
              ean: Schema.String.annotate({
                description:
                  'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                jsonSchemaExamples: ['12345567'],
              }),
              estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                description: 'Estimated date arrival.',
                jsonSchemaExamples: [''],
              }),
              images: Schema.Array(
                Schema.Struct({
                  imageId: Schema.String.annotate({
                    description: 'Image ID.',
                    jsonSchemaExamples: ['155489'],
                  }),
                  imageLabel: Schema.String.annotate({
                    description: 'Image label.',
                    jsonSchemaExamples: ['Label test'],
                  }),
                  imageLastModified: Schema.String.annotate({
                    description: 'Date and time of the last update of the image.',
                    jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                  }),
                  imageTag: Schema.String.annotate({
                    description: 'Image tag.',
                    jsonSchemaExamples: [
                      '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                    ],
                  }),
                  imageText: Schema.NullOr(Schema.String).annotate({
                    description: 'Image text.',
                    jsonSchemaExamples: ['hoegaarden-kit'],
                  }),
                  imageUrl: Schema.String.annotate({
                    description: 'Image URL.',
                    jsonSchemaExamples: [
                      'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    ],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of information about the SKU image.',
                jsonSchemaExamples: [
                  [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                ],
              }),
              isKit: Schema.Boolean.annotate({
                description: 'If the SKU is part of a kit.',
                jsonSchemaExamples: [true],
              }),
              itemId: Schema.String.annotate({
                description: 'SKU ID.',
                jsonSchemaExamples: ['310118469'],
              }),
              kitItems: Schema.Array(
                Schema.Struct({
                  amount: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Amount of the SKU component in the kit.',
                    jsonSchemaExamples: [6],
                  }),
                  itemId: Schema.String.annotate({
                    description: 'SKU kit component ID.',
                    jsonSchemaExamples: ['310118466'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
              ).annotate({
                description: 'Array with information of SKUs components from a Kit.',
                jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
              }),
              measurementUnit: Schema.String.annotate({
                description:
                  "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                jsonSchemaExamples: ['un'],
              }),
              modalType: Schema.NullOr(Schema.String).annotate({
                description: 'Modal Type.',
                jsonSchemaExamples: ['Modal Type test'],
              }),
              name: Schema.String.annotate({
                description: 'SKU name.',
                jsonSchemaExamples: ['Kit com 6'],
              }),
              nameComplete: Schema.String.annotate({
                description: 'SKU complete name.',
                jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
              }),
              referenceId: Schema.Array(
                Schema.Struct({
                  Key: Schema.String.annotate({
                    description: 'Reference Code.',
                    jsonSchemaExamples: ['RefId'],
                  }),
                  Value: Schema.String.annotate({
                    description:
                      'Unique reference code used internally for organizational purposes.',
                    jsonSchemaExamples: ['000806'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
              ).annotate({
                description: 'Reference code ID.',
                jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
              }),
              sellers: Schema.Array(
                Schema.Struct({
                  addToCartLink: Schema.String.annotate({
                    description: 'URL to add the product to the cart.',
                    jsonSchemaExamples: [
                      'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                    ],
                  }),
                  commertialOffer: Schema.Struct({
                    AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Use the `IsAvailable` field instead.',
                      jsonSchemaExamples: [16],
                    }),
                    BuyTogether: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'Array of other products that can be bought together with the product in question.',
                      jsonSchemaExamples: [[]],
                    }),
                    CacheVersionUsedToCallCheckout: Schema.String.annotate({
                      description: 'Cache version used to call checkout.',
                      jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                    }),
                    DeliverySlaSamples: Schema.Array(
                      Schema.Struct({
                        DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                          description: 'Delivery SLA per types.',
                          jsonSchemaExamples: [[]],
                        }),
                        Region: Schema.NullOr(Schema.String).annotate({
                          description: 'Region.',
                          jsonSchemaExamples: [null],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                      }),
                    ).annotate({
                      description: 'Delivery SLA samples.',
                      jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                    }),
                    DeliverySlaSamplesPerRegion: Schema.Struct({
                      '0': Schema.optionalKey(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          description: 'Delivery SLA ID.',
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ),
                    }).annotate({
                      description: 'Delivery SLA samples per region.',
                      jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                    }),
                    DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                      description: 'Discount hightlight.',
                      jsonSchemaExamples: [[]],
                    }),
                    GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                      description: 'Get info error message.',
                      jsonSchemaExamples: [null],
                    }),
                    GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                      description: 'Array of SKU gifts IDs.',
                      jsonSchemaExamples: [[]],
                    }),
                    Installments: Schema.Array(
                      Schema.Struct({
                        InterestRate: Schema.Number.annotate({
                          description: 'Interest rate of the installment.',
                          jsonSchemaExamples: [0],
                        }),
                        Name: Schema.String.annotate({
                          description: 'Name of the installment.',
                          jsonSchemaExamples: ['Visa à vista'],
                        }),
                        NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of the installment.',
                          jsonSchemaExamples: [1],
                        }),
                        PaymentSystemGroupName: Schema.String.annotate({
                          description: 'Payment system group name of the installment.',
                          jsonSchemaExamples: ['creditCardPaymentGroup'],
                        }),
                        PaymentSystemName: Schema.String.annotate({
                          description: 'Payment system name of the installment.',
                          jsonSchemaExamples: ['Visa'],
                        }),
                        TotalValuePlusInterestRate: Schema.Number.annotate({
                          description: 'Total value plus interest rate of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                        Value: Schema.Number.annotate({
                          description: 'Value of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                      }),
                    ).annotate({
                      description: 'Installments options.',
                      jsonSchemaExamples: [
                        [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                        ],
                      ],
                    }),
                    IsAvailable: Schema.Boolean.annotate({
                      description: 'If the product is available or not.',
                      jsonSchemaExamples: [true],
                    }),
                    ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                      description: 'Item metadata attachment.',
                      jsonSchemaExamples: [[]],
                    }),
                    ListPrice: Schema.Number.annotate({
                      description: 'List price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PaymentOptions: Schema.Struct({
                      availableAccounts: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available accounts.',
                        jsonSchemaExamples: [[]],
                      }),
                      availableTokens: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available tokens.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCardMessages.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCards: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCards.',
                        jsonSchemaExamples: [[]],
                      }),
                      installmentOptions: Schema.Array(
                        Schema.Struct({
                          bin: Schema.NullOr(Schema.String).annotate({
                            description: 'Bin.',
                            jsonSchemaExamples: [null],
                          }),
                          installments: Schema.Array(
                            Schema.Struct({
                              count: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Count.',
                                jsonSchemaExamples: [1],
                              }),
                              hasInterestRate: Schema.Boolean.annotate({
                                description: 'Has interest rate.',
                                jsonSchemaExamples: [false],
                              }),
                              interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Interest rate.',
                                jsonSchemaExamples: [0],
                              }),
                              sellerMerchantInstallments: Schema.Array(
                                Schema.Struct({
                                  count: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Count.',
                                    jsonSchemaExamples: [1],
                                  }),
                                  hasInterestRate: Schema.Boolean.annotate({
                                    description: 'Has interest rate.',
                                    jsonSchemaExamples: [false],
                                  }),
                                  id: Schema.String.annotate({
                                    description: 'ID.',
                                    jsonSchemaExamples: ['MERCH'],
                                  }),
                                  interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Interest rate.',
                                    jsonSchemaExamples: [0],
                                  }),
                                  total: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                  value: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Value.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                }),
                              ).annotate({
                                description: 'Seller merchant installments.',
                                jsonSchemaExamples: [
                                  [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                ],
                              }),
                              total: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total.',
                                jsonSchemaExamples: [4200],
                              }),
                              value: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Value.',
                                jsonSchemaExamples: [4200],
                              }),
                            }).annotate({
                              jsonSchemaExamples: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                            }),
                          ).annotate({
                            description: 'Installments.',
                            jsonSchemaExamples: [
                              [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                              ],
                            ],
                          }),
                          paymentGroupName: Schema.String.annotate({
                            description: 'Payment group name.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          paymentName: Schema.String.annotate({
                            description: 'Payment name.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          paymentSystem: Schema.String.annotate({
                            description: 'Payment system.',
                            jsonSchemaExamples: ['2'],
                          }),
                          value: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Value.',
                            jsonSchemaExamples: [4200],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'installment options.',
                        jsonSchemaExamples: [
                          [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                        ],
                      }),
                      paymentSystems: Schema.Array(
                        Schema.Struct({
                          availablePayments: Schema.NullOr(Schema.String).annotate({
                            description: 'Available payments.',
                            jsonSchemaExamples: [''],
                          }),
                          description: Schema.NullOr(Schema.String).annotate({
                            description: 'Description.',
                            jsonSchemaExamples: [''],
                          }),
                          dueDate: Schema.String.annotate({
                            description: 'Due date.',
                            jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                          }),
                          groupName: Schema.String.annotate({
                            description: 'Group name.',
                            jsonSchemaExamples: ['promissoryPaymentGroup'],
                          }),
                          id: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'ID.',
                            jsonSchemaExamples: [17],
                          }),
                          isCustom: Schema.Boolean.annotate({
                            description: 'If is custom or not.',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Name.',
                            jsonSchemaExamples: ['Promissory'],
                          }),
                          requiresAuthentication: Schema.Boolean.annotate({
                            description: 'If requires authentication.',
                            jsonSchemaExamples: [false],
                          }),
                          requiresDocument: Schema.Boolean.annotate({
                            description: 'If requires document or not.',
                            jsonSchemaExamples: [false],
                          }),
                          stringId: Schema.String.annotate({
                            description: 'String ID.',
                            jsonSchemaExamples: ['17'],
                          }),
                          template: Schema.String.annotate({
                            description: 'Template.',
                            jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                          }),
                          validator: Schema.NullOr(Schema.String).annotate({
                            description: 'Validator.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Payment systems.',
                        jsonSchemaExamples: [
                          [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        ],
                      }),
                      payments: Schema.Array(Schema.Unknown).annotate({
                        description: 'Payments.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'Payment options.',
                      jsonSchemaExamples: [
                        {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                      ],
                    }),
                    Price: Schema.Number.annotate({
                      description: 'Price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PriceValidUntil: Schema.String.annotate({
                      description: 'Price of the product valid until a certain date.',
                      jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                    }),
                    PriceWithoutDiscount: Schema.Number.annotate({
                      description: 'Price of the product without discount.',
                      jsonSchemaExamples: [42],
                    }),
                    RewardValue: Schema.Number.annotate({
                      description: 'Reward value of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Trade policy which the product is contained.',
                      jsonSchemaExamples: [0],
                    }),
                    Tax: Schema.Number.annotate({
                      description: 'Tax of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    Teasers: Schema.Array(Schema.Unknown).annotate({
                      description: 'Teasers.',
                      jsonSchemaExamples: [[]],
                    }),
                  }).annotate({
                    description: 'AKA Commertial Condition.',
                    jsonSchemaExamples: [
                      {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                    ],
                  }),
                  sellerDefault: Schema.Boolean.annotate({
                    description: 'If the seller is default or not.',
                    jsonSchemaExamples: [true],
                  }),
                  sellerId: Schema.String.annotate({
                    description: 'SKU seller ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                  sellerName: Schema.String.annotate({
                    description: 'SKU seller name.',
                    jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of SKU sellers.',
                jsonSchemaExamples: [
                  [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                ],
              }),
              unitMultiplier: Schema.Number.annotate({
                description:
                  'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            }),
          ).annotate({
            description: 'Array containing the product SKU general information.',
            jsonSchemaExamples: [
              [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            ],
          }),
          link: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: [
              'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
            ],
          }),
          linkText: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
          }),
          metaTagDescription: Schema.String.annotate({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            jsonSchemaExamples: ['Category for Beers'],
          }),
          productClusters: Schema.Struct({}).annotate({
            description: "Product clusters' IDs and names.",
            jsonSchemaExamples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
          productId: Schema.String.annotate({
            description: 'Product unique identifier.',
            jsonSchemaExamples: ['35'],
          }),
          productName: Schema.String.annotate({
            description: 'Product name.',
            jsonSchemaExamples: ['Kit de Hoegaarden'],
          }),
          productReference: Schema.String.annotate({
            description: 'Product reference.',
            jsonSchemaExamples: ['000806'],
          }),
          productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Product reference ID.',
            jsonSchemaExamples: [1234],
          }),
          productTitle: Schema.String.annotate({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
          }),
          releaseDate: Schema.String.annotate({
            description: 'Product release date.',
            jsonSchemaExamples: ['2020-10-07T00:00:00'],
          }),
          searchableClusters: Schema.Struct({}).annotate({
            description: 'Searchable clusters IDs and names',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in input),
        ),
      ),
    ),
  ),
})

export const getApiCatalogSystemPubProductsSearchProductTextLinkPHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'product-text-link': Schema.String.annotate({ jsonSchemaExamples: ['blue-shirt'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          allSpecifications: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification.',
              jsonSchemaExamples: ['Percentual'],
            }),
          ).annotate({
            description: "Array of the product's specifications.",
            jsonSchemaExamples: [['Percentuals', 'Percentual']],
          }),
          allSpecificationsGroups: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification group',
              jsonSchemaExamples: ['Teste da Api2'],
            }),
          ).annotate({
            description: "Array of the product's specifications groups.",
            jsonSchemaExamples: [['Total', 'Teste da Api2']],
          }),
          brand: Schema.String.annotate({
            description: 'Brand name.',
            jsonSchemaExamples: ['Hoegaarden'],
          }),
          brandId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product brand ID.',
            jsonSchemaExamples: [2000004],
          }),
          brandImageUrl: Schema.String.annotate({
            description: "Product's brand image URL.",
            jsonSchemaExamples: [
              'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
            ],
          }),
          categories: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories URLs.",
            jsonSchemaExamples: [['/Beers Beers Mesmo/']],
          }),
          categoriesIds: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories IDs.",
            jsonSchemaExamples: [['/1/']],
          }),
          categoryId: Schema.String.annotate({
            description: 'Product category ID.',
            jsonSchemaExamples: ['1'],
          }),
          clusterHighlights: Schema.Struct({}).annotate({
            description: 'Cluster highlight ID and name.',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
          description: Schema.NullOr(Schema.String).annotate({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            jsonSchemaExamples: ['Description example'],
          }),
          items: Schema.Array(
            Schema.Struct({
              Videos: Schema.Array(Schema.Unknown).annotate({
                description: 'Videos.',
                jsonSchemaExamples: [[]],
              }),
              complementName: Schema.String.annotate({
                description: 'SKU complement name.',
                jsonSchemaExamples: ['Complement name'],
              }),
              ean: Schema.String.annotate({
                description:
                  'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                jsonSchemaExamples: ['12345567'],
              }),
              estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                description: 'Estimated date arrival.',
                jsonSchemaExamples: [''],
              }),
              images: Schema.Array(
                Schema.Struct({
                  imageId: Schema.String.annotate({
                    description: 'Image ID.',
                    jsonSchemaExamples: ['155489'],
                  }),
                  imageLabel: Schema.String.annotate({
                    description: 'Image label.',
                    jsonSchemaExamples: ['Label test'],
                  }),
                  imageLastModified: Schema.String.annotate({
                    description: 'Date and time of the last update of the image.',
                    jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                  }),
                  imageTag: Schema.String.annotate({
                    description: 'Image tag.',
                    jsonSchemaExamples: [
                      '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                    ],
                  }),
                  imageText: Schema.NullOr(Schema.String).annotate({
                    description: 'Image text.',
                    jsonSchemaExamples: ['hoegaarden-kit'],
                  }),
                  imageUrl: Schema.String.annotate({
                    description: 'Image URL.',
                    jsonSchemaExamples: [
                      'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    ],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of information about the SKU image.',
                jsonSchemaExamples: [
                  [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                ],
              }),
              isKit: Schema.Boolean.annotate({
                description: 'If the SKU is part of a kit.',
                jsonSchemaExamples: [true],
              }),
              itemId: Schema.String.annotate({
                description: 'SKU ID.',
                jsonSchemaExamples: ['310118469'],
              }),
              kitItems: Schema.Array(
                Schema.Struct({
                  amount: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Amount of the SKU component in the kit.',
                    jsonSchemaExamples: [6],
                  }),
                  itemId: Schema.String.annotate({
                    description: 'SKU kit component ID.',
                    jsonSchemaExamples: ['310118466'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
              ).annotate({
                description: 'Array with information of SKUs components from a Kit.',
                jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
              }),
              measurementUnit: Schema.String.annotate({
                description:
                  "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                jsonSchemaExamples: ['un'],
              }),
              modalType: Schema.NullOr(Schema.String).annotate({
                description: 'Modal Type.',
                jsonSchemaExamples: ['Modal Type test'],
              }),
              name: Schema.String.annotate({
                description: 'SKU name.',
                jsonSchemaExamples: ['Kit com 6'],
              }),
              nameComplete: Schema.String.annotate({
                description: 'SKU complete name.',
                jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
              }),
              referenceId: Schema.Array(
                Schema.Struct({
                  Key: Schema.String.annotate({
                    description: 'Reference Code.',
                    jsonSchemaExamples: ['RefId'],
                  }),
                  Value: Schema.String.annotate({
                    description:
                      'Unique reference code used internally for organizational purposes.',
                    jsonSchemaExamples: ['000806'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
              ).annotate({
                description: 'Reference code ID.',
                jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
              }),
              sellers: Schema.Array(
                Schema.Struct({
                  addToCartLink: Schema.String.annotate({
                    description: 'URL to add the product to the cart.',
                    jsonSchemaExamples: [
                      'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                    ],
                  }),
                  commertialOffer: Schema.Struct({
                    AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Use the `IsAvailable` field instead.',
                      jsonSchemaExamples: [16],
                    }),
                    BuyTogether: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'Array of other products that can be bought together with the product in question.',
                      jsonSchemaExamples: [[]],
                    }),
                    CacheVersionUsedToCallCheckout: Schema.String.annotate({
                      description: 'Cache version used to call checkout.',
                      jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                    }),
                    DeliverySlaSamples: Schema.Array(
                      Schema.Struct({
                        DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                          description: 'Delivery SLA per types.',
                          jsonSchemaExamples: [[]],
                        }),
                        Region: Schema.NullOr(Schema.String).annotate({
                          description: 'Region.',
                          jsonSchemaExamples: [null],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                      }),
                    ).annotate({
                      description: 'Delivery SLA samples.',
                      jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                    }),
                    DeliverySlaSamplesPerRegion: Schema.Struct({
                      '0': Schema.optionalKey(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          description: 'Delivery SLA ID.',
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ),
                    }).annotate({
                      description: 'Delivery SLA samples per region.',
                      jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                    }),
                    DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                      description: 'Discount hightlight.',
                      jsonSchemaExamples: [[]],
                    }),
                    GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                      description: 'Get info error message.',
                      jsonSchemaExamples: [null],
                    }),
                    GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                      description: 'Array of SKU gifts IDs.',
                      jsonSchemaExamples: [[]],
                    }),
                    Installments: Schema.Array(
                      Schema.Struct({
                        InterestRate: Schema.Number.annotate({
                          description: 'Interest rate of the installment.',
                          jsonSchemaExamples: [0],
                        }),
                        Name: Schema.String.annotate({
                          description: 'Name of the installment.',
                          jsonSchemaExamples: ['Visa à vista'],
                        }),
                        NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of the installment.',
                          jsonSchemaExamples: [1],
                        }),
                        PaymentSystemGroupName: Schema.String.annotate({
                          description: 'Payment system group name of the installment.',
                          jsonSchemaExamples: ['creditCardPaymentGroup'],
                        }),
                        PaymentSystemName: Schema.String.annotate({
                          description: 'Payment system name of the installment.',
                          jsonSchemaExamples: ['Visa'],
                        }),
                        TotalValuePlusInterestRate: Schema.Number.annotate({
                          description: 'Total value plus interest rate of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                        Value: Schema.Number.annotate({
                          description: 'Value of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                      }),
                    ).annotate({
                      description: 'Installments options.',
                      jsonSchemaExamples: [
                        [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                        ],
                      ],
                    }),
                    IsAvailable: Schema.Boolean.annotate({
                      description: 'If the product is available or not.',
                      jsonSchemaExamples: [true],
                    }),
                    ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                      description: 'Item metadata attachment.',
                      jsonSchemaExamples: [[]],
                    }),
                    ListPrice: Schema.Number.annotate({
                      description: 'List price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PaymentOptions: Schema.Struct({
                      availableAccounts: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available accounts.',
                        jsonSchemaExamples: [[]],
                      }),
                      availableTokens: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available tokens.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCardMessages.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCards: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCards.',
                        jsonSchemaExamples: [[]],
                      }),
                      installmentOptions: Schema.Array(
                        Schema.Struct({
                          bin: Schema.NullOr(Schema.String).annotate({
                            description: 'Bin.',
                            jsonSchemaExamples: [null],
                          }),
                          installments: Schema.Array(
                            Schema.Struct({
                              count: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Count.',
                                jsonSchemaExamples: [1],
                              }),
                              hasInterestRate: Schema.Boolean.annotate({
                                description: 'Has interest rate.',
                                jsonSchemaExamples: [false],
                              }),
                              interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Interest rate.',
                                jsonSchemaExamples: [0],
                              }),
                              sellerMerchantInstallments: Schema.Array(
                                Schema.Struct({
                                  count: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Count.',
                                    jsonSchemaExamples: [1],
                                  }),
                                  hasInterestRate: Schema.Boolean.annotate({
                                    description: 'Has interest rate.',
                                    jsonSchemaExamples: [false],
                                  }),
                                  id: Schema.String.annotate({
                                    description: 'ID.',
                                    jsonSchemaExamples: ['MERCH'],
                                  }),
                                  interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Interest rate.',
                                    jsonSchemaExamples: [0],
                                  }),
                                  total: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                  value: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Value.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                }),
                              ).annotate({
                                description: 'Seller merchant installments.',
                                jsonSchemaExamples: [
                                  [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                ],
                              }),
                              total: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total.',
                                jsonSchemaExamples: [4200],
                              }),
                              value: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Value.',
                                jsonSchemaExamples: [4200],
                              }),
                            }).annotate({
                              jsonSchemaExamples: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                            }),
                          ).annotate({
                            description: 'Installments.',
                            jsonSchemaExamples: [
                              [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                              ],
                            ],
                          }),
                          paymentGroupName: Schema.String.annotate({
                            description: 'Payment group name.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          paymentName: Schema.String.annotate({
                            description: 'Payment name.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          paymentSystem: Schema.String.annotate({
                            description: 'Payment system.',
                            jsonSchemaExamples: ['2'],
                          }),
                          value: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Value.',
                            jsonSchemaExamples: [4200],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'installment options.',
                        jsonSchemaExamples: [
                          [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                        ],
                      }),
                      paymentSystems: Schema.Array(
                        Schema.Struct({
                          availablePayments: Schema.NullOr(Schema.String).annotate({
                            description: 'Available payments.',
                            jsonSchemaExamples: [''],
                          }),
                          description: Schema.NullOr(Schema.String).annotate({
                            description: 'Description.',
                            jsonSchemaExamples: [''],
                          }),
                          dueDate: Schema.String.annotate({
                            description: 'Due date.',
                            jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                          }),
                          groupName: Schema.String.annotate({
                            description: 'Group name.',
                            jsonSchemaExamples: ['promissoryPaymentGroup'],
                          }),
                          id: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'ID.',
                            jsonSchemaExamples: [17],
                          }),
                          isCustom: Schema.Boolean.annotate({
                            description: 'If is custom or not.',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Name.',
                            jsonSchemaExamples: ['Promissory'],
                          }),
                          requiresAuthentication: Schema.Boolean.annotate({
                            description: 'If requires authentication.',
                            jsonSchemaExamples: [false],
                          }),
                          requiresDocument: Schema.Boolean.annotate({
                            description: 'If requires document or not.',
                            jsonSchemaExamples: [false],
                          }),
                          stringId: Schema.String.annotate({
                            description: 'String ID.',
                            jsonSchemaExamples: ['17'],
                          }),
                          template: Schema.String.annotate({
                            description: 'Template.',
                            jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                          }),
                          validator: Schema.NullOr(Schema.String).annotate({
                            description: 'Validator.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Payment systems.',
                        jsonSchemaExamples: [
                          [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        ],
                      }),
                      payments: Schema.Array(Schema.Unknown).annotate({
                        description: 'Payments.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'Payment options.',
                      jsonSchemaExamples: [
                        {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                      ],
                    }),
                    Price: Schema.Number.annotate({
                      description: 'Price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PriceValidUntil: Schema.String.annotate({
                      description: 'Price of the product valid until a certain date.',
                      jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                    }),
                    PriceWithoutDiscount: Schema.Number.annotate({
                      description: 'Price of the product without discount.',
                      jsonSchemaExamples: [42],
                    }),
                    RewardValue: Schema.Number.annotate({
                      description: 'Reward value of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Trade policy which the product is contained.',
                      jsonSchemaExamples: [0],
                    }),
                    Tax: Schema.Number.annotate({
                      description: 'Tax of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    Teasers: Schema.Array(Schema.Unknown).annotate({
                      description: 'Teasers.',
                      jsonSchemaExamples: [[]],
                    }),
                  }).annotate({
                    description: 'AKA Commertial Condition.',
                    jsonSchemaExamples: [
                      {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                    ],
                  }),
                  sellerDefault: Schema.Boolean.annotate({
                    description: 'If the seller is default or not.',
                    jsonSchemaExamples: [true],
                  }),
                  sellerId: Schema.String.annotate({
                    description: 'SKU seller ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                  sellerName: Schema.String.annotate({
                    description: 'SKU seller name.',
                    jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of SKU sellers.',
                jsonSchemaExamples: [
                  [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                ],
              }),
              unitMultiplier: Schema.Number.annotate({
                description:
                  'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            }),
          ).annotate({
            description: 'Array containing the product SKU general information.',
            jsonSchemaExamples: [
              [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            ],
          }),
          link: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: [
              'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
            ],
          }),
          linkText: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
          }),
          metaTagDescription: Schema.String.annotate({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            jsonSchemaExamples: ['Category for Beers'],
          }),
          productClusters: Schema.Struct({}).annotate({
            description: "Product clusters' IDs and names.",
            jsonSchemaExamples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
          productId: Schema.String.annotate({
            description: 'Product unique identifier.',
            jsonSchemaExamples: ['35'],
          }),
          productName: Schema.String.annotate({
            description: 'Product name.',
            jsonSchemaExamples: ['Kit de Hoegaarden'],
          }),
          productReference: Schema.String.annotate({
            description: 'Product reference.',
            jsonSchemaExamples: ['000806'],
          }),
          productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Product reference ID.',
            jsonSchemaExamples: [1234],
          }),
          productTitle: Schema.String.annotate({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
          }),
          releaseDate: Schema.String.annotate({
            description: 'Product release date.',
            jsonSchemaExamples: ['2020-10-07T00:00:00'],
          }),
          searchableClusters: Schema.Struct({}).annotate({
            description: 'Searchable clusters IDs and names',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in input),
        ),
      ),
    ),
  ),
})

export const getApiCatalogSystemPubProductsSearchSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ search: Schema.String.annotate({ jsonSchemaExamples: ['jacket'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          allSpecifications: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification.',
              jsonSchemaExamples: ['Percentual'],
            }),
          ).annotate({
            description: "Array of the product's specifications.",
            jsonSchemaExamples: [['Percentuals', 'Percentual']],
          }),
          allSpecificationsGroups: Schema.Array(
            Schema.String.annotate({
              description: 'Product specification group',
              jsonSchemaExamples: ['Teste da Api2'],
            }),
          ).annotate({
            description: "Array of the product's specifications groups.",
            jsonSchemaExamples: [['Total', 'Teste da Api2']],
          }),
          brand: Schema.String.annotate({
            description: 'Brand name.',
            jsonSchemaExamples: ['Hoegaarden'],
          }),
          brandId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product brand ID.',
            jsonSchemaExamples: [2000004],
          }),
          brandImageUrl: Schema.String.annotate({
            description: "Product's brand image URL.",
            jsonSchemaExamples: [
              'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
            ],
          }),
          categories: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories URLs.",
            jsonSchemaExamples: [['/Beers Beers Mesmo/']],
          }),
          categoriesIds: Schema.Array(Schema.Unknown).annotate({
            description: "Array of the product's categories IDs.",
            jsonSchemaExamples: [['/1/']],
          }),
          categoryId: Schema.String.annotate({
            description: 'Product category ID.',
            jsonSchemaExamples: ['1'],
          }),
          clusterHighlights: Schema.Struct({}).annotate({
            description: 'Cluster highlight ID and name.',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
          description: Schema.NullOr(Schema.String).annotate({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            jsonSchemaExamples: ['Description example'],
          }),
          items: Schema.Array(
            Schema.Struct({
              Videos: Schema.Array(Schema.Unknown).annotate({
                description: 'Videos.',
                jsonSchemaExamples: [[]],
              }),
              complementName: Schema.String.annotate({
                description: 'SKU complement name.',
                jsonSchemaExamples: ['Complement name'],
              }),
              ean: Schema.String.annotate({
                description:
                  'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                jsonSchemaExamples: ['12345567'],
              }),
              estimatedDateArrival: Schema.NullOr(Schema.String).annotate({
                description: 'Estimated date arrival.',
                jsonSchemaExamples: [''],
              }),
              images: Schema.Array(
                Schema.Struct({
                  imageId: Schema.String.annotate({
                    description: 'Image ID.',
                    jsonSchemaExamples: ['155489'],
                  }),
                  imageLabel: Schema.String.annotate({
                    description: 'Image label.',
                    jsonSchemaExamples: ['Label test'],
                  }),
                  imageLastModified: Schema.String.annotate({
                    description: 'Date and time of the last update of the image.',
                    jsonSchemaExamples: ['2020-10-07T12:49:27.5800000Z'],
                  }),
                  imageTag: Schema.String.annotate({
                    description: 'Image tag.',
                    jsonSchemaExamples: [
                      '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                    ],
                  }),
                  imageText: Schema.NullOr(Schema.String).annotate({
                    description: 'Image text.',
                    jsonSchemaExamples: ['hoegaarden-kit'],
                  }),
                  imageUrl: Schema.String.annotate({
                    description: 'Image URL.',
                    jsonSchemaExamples: [
                      'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    ],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of information about the SKU image.',
                jsonSchemaExamples: [
                  [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                ],
              }),
              isKit: Schema.Boolean.annotate({
                description: 'If the SKU is part of a kit.',
                jsonSchemaExamples: [true],
              }),
              itemId: Schema.String.annotate({
                description: 'SKU ID.',
                jsonSchemaExamples: ['310118469'],
              }),
              kitItems: Schema.Array(
                Schema.Struct({
                  amount: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Amount of the SKU component in the kit.',
                    jsonSchemaExamples: [6],
                  }),
                  itemId: Schema.String.annotate({
                    description: 'SKU kit component ID.',
                    jsonSchemaExamples: ['310118466'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ amount: 6, itemId: '310118466' }] }),
              ).annotate({
                description: 'Array with information of SKUs components from a Kit.',
                jsonSchemaExamples: [[{ amount: 6, itemId: '310118466' }]],
              }),
              measurementUnit: Schema.String.annotate({
                description:
                  "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                jsonSchemaExamples: ['un'],
              }),
              modalType: Schema.NullOr(Schema.String).annotate({
                description: 'Modal Type.',
                jsonSchemaExamples: ['Modal Type test'],
              }),
              name: Schema.String.annotate({
                description: 'SKU name.',
                jsonSchemaExamples: ['Kit com 6'],
              }),
              nameComplete: Schema.String.annotate({
                description: 'SKU complete name.',
                jsonSchemaExamples: ['Kit de Hoegaarden Kit com 6'],
              }),
              referenceId: Schema.Array(
                Schema.Struct({
                  Key: Schema.String.annotate({
                    description: 'Reference Code.',
                    jsonSchemaExamples: ['RefId'],
                  }),
                  Value: Schema.String.annotate({
                    description:
                      'Unique reference code used internally for organizational purposes.',
                    jsonSchemaExamples: ['000806'],
                  }),
                }).annotate({ jsonSchemaExamples: [{ Key: 'RefId', Value: '000806' }] }),
              ).annotate({
                description: 'Reference code ID.',
                jsonSchemaExamples: [[{ Key: 'RefId', Value: '000806' }]],
              }),
              sellers: Schema.Array(
                Schema.Struct({
                  addToCartLink: Schema.String.annotate({
                    description: 'URL to add the product to the cart.',
                    jsonSchemaExamples: [
                      'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                    ],
                  }),
                  commertialOffer: Schema.Struct({
                    AvailableQuantity: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Use the `IsAvailable` field instead.',
                      jsonSchemaExamples: [16],
                    }),
                    BuyTogether: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'Array of other products that can be bought together with the product in question.',
                      jsonSchemaExamples: [[]],
                    }),
                    CacheVersionUsedToCallCheckout: Schema.String.annotate({
                      description: 'Cache version used to call checkout.',
                      jsonSchemaExamples: ['95EF7E5476DF276E679167A399FE3103_'],
                    }),
                    DeliverySlaSamples: Schema.Array(
                      Schema.Struct({
                        DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                          description: 'Delivery SLA per types.',
                          jsonSchemaExamples: [[]],
                        }),
                        Region: Schema.NullOr(Schema.String).annotate({
                          description: 'Region.',
                          jsonSchemaExamples: [null],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                      }),
                    ).annotate({
                      description: 'Delivery SLA samples.',
                      jsonSchemaExamples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                    }),
                    DeliverySlaSamplesPerRegion: Schema.Struct({
                      '0': Schema.optionalKey(
                        Schema.Struct({
                          DeliverySlaPerTypes: Schema.Array(Schema.Unknown).annotate({
                            description: 'Delivery SLA per types.',
                            jsonSchemaExamples: [[]],
                          }),
                          Region: Schema.NullOr(Schema.String).annotate({
                            description: 'Region.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          description: 'Delivery SLA ID.',
                          jsonSchemaExamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        }),
                      ),
                    }).annotate({
                      description: 'Delivery SLA samples per region.',
                      jsonSchemaExamples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                    }),
                    DiscountHighLight: Schema.Array(Schema.Unknown).annotate({
                      description: 'Discount hightlight.',
                      jsonSchemaExamples: [[]],
                    }),
                    GetInfoErrorMessage: Schema.NullOr(Schema.String).annotate({
                      description: 'Get info error message.',
                      jsonSchemaExamples: [null],
                    }),
                    GiftSkuIds: Schema.Array(Schema.Unknown).annotate({
                      description: 'Array of SKU gifts IDs.',
                      jsonSchemaExamples: [[]],
                    }),
                    Installments: Schema.Array(
                      Schema.Struct({
                        InterestRate: Schema.Number.annotate({
                          description: 'Interest rate of the installment.',
                          jsonSchemaExamples: [0],
                        }),
                        Name: Schema.String.annotate({
                          description: 'Name of the installment.',
                          jsonSchemaExamples: ['Visa à vista'],
                        }),
                        NumberOfInstallments: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of the installment.',
                          jsonSchemaExamples: [1],
                        }),
                        PaymentSystemGroupName: Schema.String.annotate({
                          description: 'Payment system group name of the installment.',
                          jsonSchemaExamples: ['creditCardPaymentGroup'],
                        }),
                        PaymentSystemName: Schema.String.annotate({
                          description: 'Payment system name of the installment.',
                          jsonSchemaExamples: ['Visa'],
                        }),
                        TotalValuePlusInterestRate: Schema.Number.annotate({
                          description: 'Total value plus interest rate of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                        Value: Schema.Number.annotate({
                          description: 'Value of the installment.',
                          jsonSchemaExamples: [42],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                      }),
                    ).annotate({
                      description: 'Installments options.',
                      jsonSchemaExamples: [
                        [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                        ],
                      ],
                    }),
                    IsAvailable: Schema.Boolean.annotate({
                      description: 'If the product is available or not.',
                      jsonSchemaExamples: [true],
                    }),
                    ItemMetadataAttachment: Schema.Array(Schema.Unknown).annotate({
                      description: 'Item metadata attachment.',
                      jsonSchemaExamples: [[]],
                    }),
                    ListPrice: Schema.Number.annotate({
                      description: 'List price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PaymentOptions: Schema.Struct({
                      availableAccounts: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available accounts.',
                        jsonSchemaExamples: [[]],
                      }),
                      availableTokens: Schema.Array(Schema.Unknown).annotate({
                        description: 'Available tokens.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCardMessages: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCardMessages.',
                        jsonSchemaExamples: [[]],
                      }),
                      giftCards: Schema.Array(Schema.Unknown).annotate({
                        description: 'GiftCards.',
                        jsonSchemaExamples: [[]],
                      }),
                      installmentOptions: Schema.Array(
                        Schema.Struct({
                          bin: Schema.NullOr(Schema.String).annotate({
                            description: 'Bin.',
                            jsonSchemaExamples: [null],
                          }),
                          installments: Schema.Array(
                            Schema.Struct({
                              count: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Count.',
                                jsonSchemaExamples: [1],
                              }),
                              hasInterestRate: Schema.Boolean.annotate({
                                description: 'Has interest rate.',
                                jsonSchemaExamples: [false],
                              }),
                              interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Interest rate.',
                                jsonSchemaExamples: [0],
                              }),
                              sellerMerchantInstallments: Schema.Array(
                                Schema.Struct({
                                  count: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Count.',
                                    jsonSchemaExamples: [1],
                                  }),
                                  hasInterestRate: Schema.Boolean.annotate({
                                    description: 'Has interest rate.',
                                    jsonSchemaExamples: [false],
                                  }),
                                  id: Schema.String.annotate({
                                    description: 'ID.',
                                    jsonSchemaExamples: ['MERCH'],
                                  }),
                                  interestRate: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Interest rate.',
                                    jsonSchemaExamples: [0],
                                  }),
                                  total: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                  value: Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Value.',
                                    jsonSchemaExamples: [4200],
                                  }),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                }),
                              ).annotate({
                                description: 'Seller merchant installments.',
                                jsonSchemaExamples: [
                                  [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                ],
                              }),
                              total: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total.',
                                jsonSchemaExamples: [4200],
                              }),
                              value: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Value.',
                                jsonSchemaExamples: [4200],
                              }),
                            }).annotate({
                              jsonSchemaExamples: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                            }),
                          ).annotate({
                            description: 'Installments.',
                            jsonSchemaExamples: [
                              [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                              ],
                            ],
                          }),
                          paymentGroupName: Schema.String.annotate({
                            description: 'Payment group name.',
                            jsonSchemaExamples: ['creditCardPaymentGroup'],
                          }),
                          paymentName: Schema.String.annotate({
                            description: 'Payment name.',
                            jsonSchemaExamples: ['Visa'],
                          }),
                          paymentSystem: Schema.String.annotate({
                            description: 'Payment system.',
                            jsonSchemaExamples: ['2'],
                          }),
                          value: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Value.',
                            jsonSchemaExamples: [4200],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'installment options.',
                        jsonSchemaExamples: [
                          [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                        ],
                      }),
                      paymentSystems: Schema.Array(
                        Schema.Struct({
                          availablePayments: Schema.NullOr(Schema.String).annotate({
                            description: 'Available payments.',
                            jsonSchemaExamples: [''],
                          }),
                          description: Schema.NullOr(Schema.String).annotate({
                            description: 'Description.',
                            jsonSchemaExamples: [''],
                          }),
                          dueDate: Schema.String.annotate({
                            description: 'Due date.',
                            jsonSchemaExamples: ['2021-07-01T18:43:00.0264384Z'],
                          }),
                          groupName: Schema.String.annotate({
                            description: 'Group name.',
                            jsonSchemaExamples: ['promissoryPaymentGroup'],
                          }),
                          id: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'ID.',
                            jsonSchemaExamples: [17],
                          }),
                          isCustom: Schema.Boolean.annotate({
                            description: 'If is custom or not.',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Name.',
                            jsonSchemaExamples: ['Promissory'],
                          }),
                          requiresAuthentication: Schema.Boolean.annotate({
                            description: 'If requires authentication.',
                            jsonSchemaExamples: [false],
                          }),
                          requiresDocument: Schema.Boolean.annotate({
                            description: 'If requires document or not.',
                            jsonSchemaExamples: [false],
                          }),
                          stringId: Schema.String.annotate({
                            description: 'String ID.',
                            jsonSchemaExamples: ['17'],
                          }),
                          template: Schema.String.annotate({
                            description: 'Template.',
                            jsonSchemaExamples: ['promissoryPaymentGroup-template'],
                          }),
                          validator: Schema.NullOr(Schema.String).annotate({
                            description: 'Validator.',
                            jsonSchemaExamples: [''],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        }),
                      ).annotate({
                        description: 'Payment systems.',
                        jsonSchemaExamples: [
                          [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                        ],
                      }),
                      payments: Schema.Array(Schema.Unknown).annotate({
                        description: 'Payments.',
                        jsonSchemaExamples: [[]],
                      }),
                    }).annotate({
                      description: 'Payment options.',
                      jsonSchemaExamples: [
                        {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                      ],
                    }),
                    Price: Schema.Number.annotate({
                      description: 'Price of the product.',
                      jsonSchemaExamples: [42],
                    }),
                    PriceValidUntil: Schema.String.annotate({
                      description: 'Price of the product valid until a certain date.',
                      jsonSchemaExamples: ['4000-01-01T03:00:00Z'],
                    }),
                    PriceWithoutDiscount: Schema.Number.annotate({
                      description: 'Price of the product without discount.',
                      jsonSchemaExamples: [42],
                    }),
                    RewardValue: Schema.Number.annotate({
                      description: 'Reward value of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    SaleChannel: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Trade policy which the product is contained.',
                      jsonSchemaExamples: [0],
                    }),
                    Tax: Schema.Number.annotate({
                      description: 'Tax of the product.',
                      jsonSchemaExamples: [0],
                    }),
                    Teasers: Schema.Array(Schema.Unknown).annotate({
                      description: 'Teasers.',
                      jsonSchemaExamples: [[]],
                    }),
                  }).annotate({
                    description: 'AKA Commertial Condition.',
                    jsonSchemaExamples: [
                      {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                    ],
                  }),
                  sellerDefault: Schema.Boolean.annotate({
                    description: 'If the seller is default or not.',
                    jsonSchemaExamples: [true],
                  }),
                  sellerId: Schema.String.annotate({
                    description: 'SKU seller ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                  sellerName: Schema.String.annotate({
                    description: 'SKU seller name.',
                    jsonSchemaExamples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                  }),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                }),
              ).annotate({
                description: 'Array of SKU sellers.',
                jsonSchemaExamples: [
                  [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                ],
              }),
              unitMultiplier: Schema.Number.annotate({
                description:
                  'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            }),
          ).annotate({
            description: 'Array containing the product SKU general information.',
            jsonSchemaExamples: [
              [
                {
                  Videos: [],
                  complementName: '',
                  ean: '',
                  estimatedDateArrival: null,
                  images: [
                    {
                      imageId: '155489',
                      imageLabel: '',
                      imageLastModified: '2020-10-07T12:49:27.5800000Z',
                      imageTag:
                        '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                      imageText: 'hoegaarden-kit',
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                    },
                  ],
                  isKit: true,
                  itemId: '310118469',
                  kitItems: [{ amount: 6, itemId: '310118466' }],
                  measurementUnit: 'un',
                  modalType: null,
                  name: 'Kit com 6',
                  nameComplete: 'Kit de Hoegaarden Kit com 6',
                  referenceId: [{ Key: 'RefId', Value: '000806' }],
                  sellers: [
                    {
                      addToCartLink:
                        'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                      commertialOffer: {
                        AvailableQuantity: 16,
                        BuyTogether: [],
                        CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                        DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                        DeliverySlaSamplesPerRegion: {
                          '0': { DeliverySlaPerTypes: [], Region: null },
                        },
                        DiscountHighLight: [],
                        GetInfoErrorMessage: null,
                        GiftSkuIds: [],
                        Installments: [
                          {
                            InterestRate: 0,
                            Name: 'Visa à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 2 vezes sem juros',
                            NumberOfInstallments: 2,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 21,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 3 vezes sem juros',
                            NumberOfInstallments: 3,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 14,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Visa 4 vezes sem juros',
                            NumberOfInstallments: 4,
                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                            PaymentSystemName: 'Visa',
                            TotalValuePlusInterestRate: 42,
                            Value: 10.5,
                          },
                          {
                            InterestRate: 0,
                            Name: 'Promissory à vista',
                            NumberOfInstallments: 1,
                            PaymentSystemGroupName: 'promissoryPaymentGroup',
                            PaymentSystemName: 'Promissory',
                            TotalValuePlusInterestRate: 42,
                            Value: 42,
                          },
                        ],
                        IsAvailable: true,
                        ItemMetadataAttachment: [],
                        ListPrice: 42,
                        PaymentOptions: {
                          availableAccounts: [],
                          availableTokens: [],
                          giftCardMessages: [],
                          giftCards: [],
                          installmentOptions: [
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                                {
                                  count: 2,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 2100,
                                    },
                                  ],
                                  total: 4200,
                                  value: 2100,
                                },
                                {
                                  count: 3,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1400,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1400,
                                },
                                {
                                  count: 4,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  total: 4200,
                                  value: 1050,
                                },
                              ],
                              paymentGroupName: 'creditCardPaymentGroup',
                              paymentName: 'Visa',
                              paymentSystem: '2',
                              value: 4200,
                            },
                            {
                              bin: null,
                              installments: [
                                {
                                  count: 1,
                                  hasInterestRate: false,
                                  interestRate: 0,
                                  sellerMerchantInstallments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      id: 'MERCH',
                                      interestRate: 0,
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  total: 4200,
                                  value: 4200,
                                },
                              ],
                              paymentGroupName: 'promissoryPaymentGroup',
                              paymentName: 'Promissory',
                              paymentSystem: '17',
                              value: 4200,
                            },
                          ],
                          paymentSystems: [
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'promissoryPaymentGroup',
                              id: 17,
                              isCustom: false,
                              name: 'Promissory',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '17',
                              template: 'promissoryPaymentGroup-template',
                              validator: null,
                            },
                            {
                              availablePayments: null,
                              description: null,
                              dueDate: '2021-07-01T18:43:00.0264384Z',
                              groupName: 'creditCardPaymentGroup',
                              id: 2,
                              isCustom: false,
                              name: 'Visa',
                              requiresAuthentication: false,
                              requiresDocument: false,
                              stringId: '2',
                              template: 'creditCardPaymentGroup-template',
                              validator: null,
                            },
                          ],
                          payments: [],
                        },
                        Price: 42,
                        PriceValidUntil: '4000-01-01T03:00:00Z',
                        PriceWithoutDiscount: 42,
                        RewardValue: 0,
                        SaleChannel: 0,
                        Tax: 0,
                        Teasers: [],
                      },
                      sellerDefault: true,
                      sellerId: '1',
                      sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                    },
                  ],
                  unitMultiplier: 1,
                },
              ],
            ],
          }),
          link: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: [
              'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
            ],
          }),
          linkText: Schema.String.annotate({
            description: 'Product URL.',
            jsonSchemaExamples: ['kit-6-cerveja-hoegaarden'],
          }),
          metaTagDescription: Schema.String.annotate({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            jsonSchemaExamples: ['Category for Beers'],
          }),
          productClusters: Schema.Struct({}).annotate({
            description: "Product clusters' IDs and names.",
            jsonSchemaExamples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
          productId: Schema.String.annotate({
            description: 'Product unique identifier.',
            jsonSchemaExamples: ['35'],
          }),
          productName: Schema.String.annotate({
            description: 'Product name.',
            jsonSchemaExamples: ['Kit de Hoegaarden'],
          }),
          productReference: Schema.String.annotate({
            description: 'Product reference.',
            jsonSchemaExamples: ['000806'],
          }),
          productReferenceCode: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Product reference ID.',
            jsonSchemaExamples: [1234],
          }),
          productTitle: Schema.String.annotate({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            jsonSchemaExamples: ['Kit 6 cerveja Hoegaarden'],
          }),
          releaseDate: Schema.String.annotate({
            description: 'Product release date.',
            jsonSchemaExamples: ['2020-10-07T00:00:00'],
          }),
          searchableClusters: Schema.Struct({}).annotate({
            description: 'Searchable clusters IDs and names',
            jsonSchemaExamples: [{ '138': 'teste2' }],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in input),
        ),
      ),
    ),
  ),
})

export const getBuscaautocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      productNameContains: Schema.String.annotate({ jsonSchemaExamples: ['jeans'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemsReturned: Schema.Array(
        Schema.Struct({
          criteria: Schema.NullOr(Schema.String).annotate({
            description: 'Item criteria.',
            jsonSchemaExamples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
          }),
          href: Schema.String.annotate({
            description: 'Item URL.',
            jsonSchemaExamples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
          }),
          items: Schema.Struct({
            imageUrl: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Product image URL.',
                jsonSchemaExamples: [
                  'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                ],
              }),
            ),
            itemId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Item ID.', jsonSchemaExamples: ['3'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product name.', jsonSchemaExamples: ['Llf'] }),
            ),
            nameComplete: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Complete product name.',
                jsonSchemaExamples: ['Cacilds Llf'],
              }),
            ),
            productId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product ID.', jsonSchemaExamples: ['1'] }),
            ),
          }).annotate({
            description: 'Array of products.',
            jsonSchemaExamples: [
              [
                {
                  imageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  itemId: '5',
                  name: 'Llf',
                  nameComplete: 'Cacilds Llf',
                  productId: '3',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description: 'Item name.',
            jsonSchemaExamples: ['cacilds - llf'],
          }),
          thumb: Schema.String.annotate({
            description: 'Item thumbnail.',
            jsonSchemaExamples: [
              '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
            ],
          }),
          thumbUrl: Schema.NullOr(Schema.String).annotate({
            description: 'Item thumbnail URL.',
            jsonSchemaExamples: [
              'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
            ],
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
              href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
              items: [],
              name: 'Cacilds in Coronas',
              thumb: '',
              thumbUrl: null,
            },
          ],
        }),
      ).annotate({
        description: 'Autocomplete returned items.',
        jsonSchemaExamples: [
          [
            {
              criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
              href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
              items: [],
              name: 'Cacilds in Coronas',
              thumb: '',
              thumbUrl: null,
            },
            {
              criteria: null,
              href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
              items: [
                {
                  imageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  itemId: '5',
                  name: 'Llf',
                  nameComplete: 'Cacilds Llf',
                  productId: '3',
                },
              ],
              name: 'cacilds - llf',
              thumb:
                '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
              thumbUrl:
                'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
            },
          ],
        ],
      }),
    }).annotate({
      description: 'The root schema comprises the entire JSON document.',
      jsonSchemaExamples: [
        {
          itemsReturned: [
            {
              criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
              href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
              items: [],
              name: 'Cacilds in Coronas',
              thumb: '',
              thumbUrl: null,
            },
            {
              criteria: null,
              href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
              items: [
                {
                  imageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  itemId: '5',
                  name: 'Llf',
                  nameComplete: 'Cacilds Llf',
                  productId: '3',
                },
              ],
              name: 'cacilds - llf',
              thumb:
                '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
              thumbUrl:
                'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
            },
          ],
        },
      ],
    }),
  ),
})
