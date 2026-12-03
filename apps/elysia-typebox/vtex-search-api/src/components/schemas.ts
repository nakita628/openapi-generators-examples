import { t } from 'elysia'

export const AplicativosDeTVSchema = t.Object(
  {
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
      Name: 'Crackle',
      Quantity: 4,
    },
    title: 'AplicativosDeTV',
  },
)

export const BrandSchema = t.Object(
  {
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }, title: 'Brand' },
)

export const Child1Schema = t.Object(
  {
    Children: t.Array(t.String(), { description: '' }),
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
    title: 'Child1',
  },
)

export const ChildSchema = t.Object(
  {
    Children: t.Array(Child1Schema, { description: '' }),
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      Children: [
        { Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 },
        { Children: [], Link: '/Eletronicos/TV/Smart-TV', Name: 'Smart TV', Quantity: 14 },
      ],
      Link: '/Eletronicos/TV',
      Name: 'TV',
      Quantity: 20,
    },
    title: 'Child',
  },
)

export const CategoriesTreeSchema = t.Object(
  {
    Children: t.Array(ChildSchema, { description: '' }),
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'CategoriesTree',
  },
)

export const DeliverySlaPerType2Schema = t.Object(
  {
    EstimatedTimeSpanToDelivery: t.Optional(t.String()),
    Price: t.Optional(t.Number()),
    TypeName: t.Optional(t.String()),
  },
  { title: 'DeliverySlaPerType2' },
)

export const Region2Schema = t.Union([
  t.Object(
    {
      CountryCode: t.Optional(t.String()),
      CultureInfoName: t.Optional(t.String()),
      Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      IsPersisted: t.Optional(t.Boolean()),
      IsRemoved: t.Optional(t.Boolean()),
      Name: t.Optional(t.String()),
      ZipCode: t.Optional(t.String()),
    },
    { title: 'Region2' },
  ),
  t.Null(),
])

export const DeliverySlaSampleSchema = t.Object(
  {
    DeliverySlaPerTypes: t.Array(DeliverySlaPerType2Schema, { description: '' }),
    Region: Region2Schema,
  },
  { example: { DeliverySlaPerTypes: [], Region: null }, title: 'DeliverySlaSample' },
)

export const DeliverySlaPerTypeSchema = t.Object(
  { EstimatedTimeSpanToDelivery: t.String(), Price: t.Number(), TypeName: t.String() },
  {
    example: { EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' },
    title: 'DeliverySlaPerType',
  },
)

export const RegionSchema = t.Union([
  t.Object(
    {
      CountryCode: t.String(),
      CultureInfoName: t.String(),
      Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      IsPersisted: t.Boolean(),
      IsRemoved: t.Boolean(),
      Name: t.String(),
      ZipCode: t.String(),
    },
    {
      example: {
        CountryCode: 'BRA',
        CultureInfoName: 'pt-BR',
        Id: 1,
        IsPersisted: true,
        IsRemoved: false,
        Name: 'Rio',
        ZipCode: '22011050',
      },
      title: 'Region',
    },
  ),
  t.Null(),
])

export const GeneratedObjectSchema = t.Object(
  {
    DeliverySlaPerTypes: t.Array(DeliverySlaPerTypeSchema, { description: '' }),
    Region: RegionSchema,
  },
  {
    example: {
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
    title: 'generatedObject',
  },
)

export const InstallmentSchema = t.Object(
  {
    InterestRate: t.Number(),
    Name: t.String(),
    NumberOfInstallments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    PaymentSystemGroupName: t.String(),
    PaymentSystemName: t.String(),
    TotalValuePlusInterestRate: t.Number(),
    Value: t.Number(),
  },
  {
    example: {
      InterestRate: 0,
      Name: 'American Express à vista',
      NumberOfInstallments: 1,
      PaymentSystemGroupName: 'creditCardPaymentGroup',
      PaymentSystemName: 'American Express',
      TotalValuePlusInterestRate: 1000,
      Value: 1000,
    },
    title: 'Installment',
  },
)

export const CommertialOfferSchema = t.Object(
  {
    AvailableQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    BuyTogether: t.Array(t.String(), { description: '' }),
    CacheVersionUsedToCallCheckout: t.String(),
    DeliverySlaSamples: t.Array(DeliverySlaSampleSchema, { description: '' }),
    DeliverySlaSamplesPerRegion: t.Record(t.String(), GeneratedObjectSchema),
    DiscountHighLight: t.Array(t.String(), { description: '' }),
    GetInfoErrorMessage: t.Union([t.String(), t.Null()]),
    GiftSkuIds: t.Array(t.String(), { description: '' }),
    Installments: t.Array(InstallmentSchema, { description: '' }),
    ListPrice: t.Number(),
    Price: t.Number(),
    PriceValidUntil: t.String(),
    Tax: t.Number(),
    Teasers: t.Array(t.String(), { description: '' }),
  },
  { title: 'CommertialOffer' },
)

export const DepartmentSchema = t.Object(
  {
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 },
    title: 'Department',
  },
)

export const ImageSchema = t.Object(
  {
    imageId: t.String(),
    imageLabel: t.String(),
    imageTag: t.String(),
    imageText: t.Union([t.String(), t.Null()]),
    imageUrl: t.String(),
  },
  {
    example: {
      imageId: '168969',
      imageLabel: '',
      imageTag:
        '<img src="~/arquivos/ids/168969-#width#-#height#/geladeira.jpg" width="#width#" height="#height#" alt="geladeira" id="" />',
      imageText: 'geladeira',
      imageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168969/geladeira.jpg',
    },
    title: 'Image',
  },
)

export const ReferenceIdSchema = t.Object(
  { Key: t.String(), Value: t.String() },
  { example: { Key: 'RefId', Value: '969697' }, title: 'ReferenceId' },
)

export const SellerSchema = t.Object(
  {
    addToCartLink: t.String(),
    commertialOffer: CommertialOfferSchema,
    sellerDefault: t.Boolean(),
    sellerId: t.String(),
    sellerName: t.String(),
  },
  { title: 'Seller' },
)

export const ItemSchema = t.Object(
  {
    COR: t.Optional(t.Array(t.String(), { description: '' })),
    TAMANHO: t.Optional(t.Array(t.String(), { description: '' })),
    complementName: t.String(),
    ean: t.String(),
    images: t.Array(ImageSchema, { description: '' }),
    itemId: t.String(),
    measurementUnit: t.String(),
    name: t.String(),
    nameComplete: t.String(),
    referenceId: t.Optional(t.Array(ReferenceIdSchema, { description: '' })),
    sellers: t.Array(SellerSchema, { description: '' }),
    unitMultiplier: t.Number(),
    variations: t.Optional(t.Array(t.String(), { description: '' })),
  },
  { title: 'Item' },
)

export const ExampleSchema = t.Object(
  {
    brand: t.String(),
    categories: t.Array(t.String(), { description: '' }),
    description: t.Union([t.String(), t.Null()]),
    items: t.Array(ItemSchema, { description: '' }),
    link: t.String(),
    linkText: t.String(),
    productId: t.String(),
    productName: t.String(),
    productReference: t.String(),
  },
  { title: 'Example' },
)

export const ResoluOSchema = t.Object(
  {
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
      Name: 'Full-HD',
      Quantity: 10,
    },
    title: 'ResoluO',
  },
)

export const TamanhoDaTelaSchema = t.Object(
  {
    Link: t.String(),
    Name: t.String(),
    Quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
      Name: 'Acima de 51 pol.',
      Quantity: 3,
    },
    title: 'TamanhoDaTela',
  },
)

export const SpecificationFiltersSchema = t.Object(
  {
    'Aplicativos de TV': t.Array(AplicativosDeTVSchema, { description: '' }),
    Resolução: t.Array(ResoluOSchema, { description: '' }),
    'Tamanho da Tela': t.Array(TamanhoDaTelaSchema, { description: '' }),
  },
  {
    example: {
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
    title: 'SpecificationFilters',
  },
)

export const Example2Schema = t.Object(
  {
    Brands: t.Array(BrandSchema, { description: '' }),
    CategoriesTrees: t.Array(CategoriesTreeSchema, { description: '' }),
    Departments: t.Array(DepartmentSchema, { description: '' }),
    SpecificationFilters: SpecificationFiltersSchema,
  },
  {
    example: {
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
    title: 'Example2',
  },
)

export const ItemsReturnedSchema = t.Object(
  {
    criteria: t.Union([t.String(), t.Null()]),
    href: t.String(),
    name: t.String(),
    thumb: t.String(),
  },
  {
    example: {
      criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
      href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
      name: 'geladeira em Departamento 8',
      thumb: '',
    },
    title: 'ItemsReturned',
  },
)

export const Example3Schema = t.Object(
  { itemsReturned: t.Array(ItemsReturnedSchema, { description: '' }) },
  {
    example: {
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
    title: 'Example3',
  },
)
