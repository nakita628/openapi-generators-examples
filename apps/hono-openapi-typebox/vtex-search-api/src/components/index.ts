import { Type, type Static } from 'typebox'

export const AplicativosDeTVSchema = Type.Object(
  { Link: Type.String(), Name: Type.String(), Quantity: Type.Integer() },
  {
    ref: 'AplicativosDeTV',
    examples: [
      {
        Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
        Name: 'Crackle',
        Quantity: 4,
      },
    ],
  },
)

export type AplicativosDeTV = Static<typeof AplicativosDeTVSchema>

export const BrandSchema = Type.Object(
  { Link: Type.String(), Name: Type.String(), Quantity: Type.Integer() },
  { ref: 'Brand', examples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }] },
)

export type Brand = Static<typeof BrandSchema>

export const Child1Schema = Type.Object(
  {
    Children: Type.Array(Type.String(), { description: '' }),
    Link: Type.String(),
    Name: Type.String(),
    Quantity: Type.Integer(),
  },
  {
    ref: 'Child1',
    examples: [{ Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 }],
  },
)

export type Child1 = Static<typeof Child1Schema>

export const ChildSchema = Type.Object(
  {
    Children: Type.Array(Child1Schema, { description: '' }),
    Link: Type.String(),
    Name: Type.String(),
    Quantity: Type.Integer(),
  },
  {
    ref: 'Child',
    examples: [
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
  },
)

export type Child = Static<typeof ChildSchema>

export const CategoriesTreeSchema = Type.Object(
  {
    Children: Type.Array(ChildSchema, { description: '' }),
    Link: Type.String(),
    Name: Type.String(),
    Quantity: Type.Integer(),
  },
  {
    ref: 'CategoriesTree',
    examples: [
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
  },
)

export type CategoriesTree = Static<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = Type.Object(
  {
    EstimatedTimeSpanToDelivery: Type.Optional(Type.String()),
    Price: Type.Optional(Type.Number()),
    TypeName: Type.Optional(Type.String()),
  },
  { ref: 'DeliverySlaPerType2' },
)

export type DeliverySlaPerType2 = Static<typeof DeliverySlaPerType2Schema>

export const Region2Schema = Type.Union([
  Type.Object(
    {
      CountryCode: Type.Optional(Type.String()),
      CultureInfoName: Type.Optional(Type.String()),
      Id: Type.Optional(Type.Integer()),
      IsPersisted: Type.Optional(Type.Boolean()),
      IsRemoved: Type.Optional(Type.Boolean()),
      Name: Type.Optional(Type.String()),
      ZipCode: Type.Optional(Type.String()),
    },
    { ref: 'Region2' },
  ),
  Type.Null(),
])

export type Region2 = Static<typeof Region2Schema>

export const DeliverySlaSampleSchema = Type.Object(
  {
    DeliverySlaPerTypes: Type.Array(DeliverySlaPerType2Schema, { description: '' }),
    Region: Region2Schema,
  },
  { ref: 'DeliverySlaSample', examples: [{ DeliverySlaPerTypes: [], Region: null }] },
)

export type DeliverySlaSample = Static<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = Type.Object(
  { EstimatedTimeSpanToDelivery: Type.String(), Price: Type.Number(), TypeName: Type.String() },
  {
    ref: 'DeliverySlaPerType',
    examples: [{ EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' }],
  },
)

export type DeliverySlaPerType = Static<typeof DeliverySlaPerTypeSchema>

export const RegionSchema = Type.Union([
  Type.Object(
    {
      CountryCode: Type.String(),
      CultureInfoName: Type.String(),
      Id: Type.Integer(),
      IsPersisted: Type.Boolean(),
      IsRemoved: Type.Boolean(),
      Name: Type.String(),
      ZipCode: Type.String(),
    },
    {
      ref: 'Region',
      examples: [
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
    },
  ),
  Type.Null(),
])

export type Region = Static<typeof RegionSchema>

export const GeneratedObjectSchema = Type.Object(
  {
    DeliverySlaPerTypes: Type.Array(DeliverySlaPerTypeSchema, { description: '' }),
    Region: RegionSchema,
  },
  {
    ref: 'generatedObject',
    examples: [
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
  },
)

export type GeneratedObject = Static<typeof GeneratedObjectSchema>

export const InstallmentSchema = Type.Object(
  {
    InterestRate: Type.Number(),
    Name: Type.String(),
    NumberOfInstallments: Type.Integer(),
    PaymentSystemGroupName: Type.String(),
    PaymentSystemName: Type.String(),
    TotalValuePlusInterestRate: Type.Number(),
    Value: Type.Number(),
  },
  {
    ref: 'Installment',
    examples: [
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
  },
)

export type Installment = Static<typeof InstallmentSchema>

export const CommertialOfferSchema = Type.Object(
  {
    AvailableQuantity: Type.Integer(),
    BuyTogether: Type.Array(Type.String(), { description: '' }),
    CacheVersionUsedToCallCheckout: Type.String(),
    DeliverySlaSamples: Type.Array(DeliverySlaSampleSchema, { description: '' }),
    DeliverySlaSamplesPerRegion: Type.Record(Type.String(), GeneratedObjectSchema),
    DiscountHighLight: Type.Array(Type.String(), { description: '' }),
    GetInfoErrorMessage: Type.Union([Type.String(), Type.Null()]),
    GiftSkuIds: Type.Array(Type.String(), { description: '' }),
    Installments: Type.Array(InstallmentSchema, { description: '' }),
    ListPrice: Type.Number(),
    Price: Type.Number(),
    PriceValidUntil: Type.String(),
    Tax: Type.Number(),
    Teasers: Type.Array(Type.String(), { description: '' }),
  },
  { ref: 'CommertialOffer' },
)

export type CommertialOffer = Static<typeof CommertialOfferSchema>

export const DepartmentSchema = Type.Object(
  { Link: Type.String(), Name: Type.String(), Quantity: Type.Integer() },
  {
    ref: 'Department',
    examples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }],
  },
)

export type Department = Static<typeof DepartmentSchema>

export const ImageSchema = Type.Object(
  {
    imageId: Type.String(),
    imageLabel: Type.String(),
    imageTag: Type.String(),
    imageText: Type.Union([Type.String(), Type.Null()]),
    imageUrl: Type.String(),
  },
  {
    ref: 'Image',
    examples: [
      {
        imageId: '168969',
        imageLabel: '',
        imageTag:
          '<img src="~/arquivos/ids/168969-#width#-#height#/geladeira.jpg" width="#width#" height="#height#" alt="geladeira" id="" />',
        imageText: 'geladeira',
        imageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168969/geladeira.jpg',
      },
    ],
  },
)

export type Image = Static<typeof ImageSchema>

export const ReferenceIdSchema = Type.Object(
  { Key: Type.String(), Value: Type.String() },
  { ref: 'ReferenceId', examples: [{ Key: 'RefId', Value: '969697' }] },
)

export type ReferenceId = Static<typeof ReferenceIdSchema>

export const SellerSchema = Type.Object(
  {
    addToCartLink: Type.String(),
    commertialOffer: CommertialOfferSchema,
    sellerDefault: Type.Boolean(),
    sellerId: Type.String(),
    sellerName: Type.String(),
  },
  { ref: 'Seller' },
)

export type Seller = Static<typeof SellerSchema>

export const ItemSchema = Type.Object(
  {
    COR: Type.Optional(Type.Array(Type.String(), { description: '' })),
    TAMANHO: Type.Optional(Type.Array(Type.String(), { description: '' })),
    complementName: Type.String(),
    ean: Type.String(),
    images: Type.Array(ImageSchema, { description: '' }),
    itemId: Type.String(),
    measurementUnit: Type.String(),
    name: Type.String(),
    nameComplete: Type.String(),
    referenceId: Type.Optional(Type.Array(ReferenceIdSchema, { description: '' })),
    sellers: Type.Array(SellerSchema, { description: '' }),
    unitMultiplier: Type.Number(),
    variations: Type.Optional(Type.Array(Type.String(), { description: '' })),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const ExampleSchema = Type.Object(
  {
    brand: Type.String(),
    categories: Type.Array(Type.String(), { description: '' }),
    description: Type.Union([Type.String(), Type.Null()]),
    items: Type.Array(ItemSchema, { description: '' }),
    link: Type.String(),
    linkText: Type.String(),
    productId: Type.String(),
    productName: Type.String(),
    productReference: Type.String(),
  },
  { ref: 'Example' },
)

export type Example = Static<typeof ExampleSchema>

export const ResoluOSchema = Type.Object(
  { Link: Type.String(), Name: Type.String(), Quantity: Type.Integer() },
  {
    ref: 'ResoluO',
    examples: [
      {
        Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
        Name: 'Full-HD',
        Quantity: 10,
      },
    ],
  },
)

export type ResoluO = Static<typeof ResoluOSchema>

export const TamanhoDaTelaSchema = Type.Object(
  { Link: Type.String(), Name: Type.String(), Quantity: Type.Integer() },
  {
    ref: 'TamanhoDaTela',
    examples: [
      {
        Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
        Name: 'Acima de 51 pol.',
        Quantity: 3,
      },
    ],
  },
)

export type TamanhoDaTela = Static<typeof TamanhoDaTelaSchema>

export const SpecificationFiltersSchema = Type.Object(
  {
    'Aplicativos de TV': Type.Array(AplicativosDeTVSchema, { description: '' }),
    Resolução: Type.Array(ResoluOSchema, { description: '' }),
    'Tamanho da Tela': Type.Array(TamanhoDaTelaSchema, { description: '' }),
  },
  {
    ref: 'SpecificationFilters',
    examples: [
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
  },
)

export type SpecificationFilters = Static<typeof SpecificationFiltersSchema>

export const Example2Schema = Type.Object(
  {
    Brands: Type.Array(BrandSchema, { description: '' }),
    CategoriesTrees: Type.Array(CategoriesTreeSchema, { description: '' }),
    Departments: Type.Array(DepartmentSchema, { description: '' }),
    SpecificationFilters: SpecificationFiltersSchema,
  },
  {
    ref: 'Example2',
    examples: [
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
  },
)

export type Example2 = Static<typeof Example2Schema>

export const ItemsReturnedSchema = Type.Object(
  {
    criteria: Type.Union([Type.String(), Type.Null()]),
    href: Type.String(),
    name: Type.String(),
    thumb: Type.String(),
  },
  {
    ref: 'ItemsReturned',
    examples: [
      {
        criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
        href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
        name: 'geladeira em Departamento 8',
        thumb: '',
      },
    ],
  },
)

export type ItemsReturned = Static<typeof ItemsReturnedSchema>

export const Example3Schema = Type.Object(
  { itemsReturned: Type.Array(ItemsReturnedSchema, { description: '' }) },
  {
    ref: 'Example3',
    examples: [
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
  },
)

export type Example3 = Static<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
