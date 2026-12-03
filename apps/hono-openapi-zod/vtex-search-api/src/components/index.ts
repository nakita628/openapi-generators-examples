import * as z from 'zod'

export const AplicativosDeTVSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({
    examples: [
      {
        Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
        Name: 'Crackle',
        Quantity: 4,
      },
    ],
  })
  .meta({ ref: 'AplicativosDeTV' })

export type AplicativosDeTV = z.infer<typeof AplicativosDeTVSchema>

export const BrandSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({ examples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }] })
  .meta({ ref: 'Brand' })

export type Brand = z.infer<typeof BrandSchema>

export const Child1Schema = z
  .object({
    Children: z.array(z.string()).meta({ description: '' }),
    Link: z.string(),
    Name: z.string(),
    Quantity: z.int32(),
  })
  .meta({
    examples: [{ Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 }],
  })
  .meta({ ref: 'Child1' })

export type Child1 = z.infer<typeof Child1Schema>

export const ChildSchema = z
  .object({
    Children: z.array(Child1Schema).meta({ description: '' }),
    Link: z.string(),
    Name: z.string(),
    Quantity: z.int32(),
  })
  .meta({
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
  })
  .meta({ ref: 'Child' })

export type Child = z.infer<typeof ChildSchema>

export const CategoriesTreeSchema = z
  .object({
    Children: z.array(ChildSchema).meta({ description: '' }),
    Link: z.string(),
    Name: z.string(),
    Quantity: z.int32(),
  })
  .meta({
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
  })
  .meta({ ref: 'CategoriesTree' })

export type CategoriesTree = z.infer<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = z
  .object({
    EstimatedTimeSpanToDelivery: z.string().exactOptional(),
    Price: z.number().exactOptional(),
    TypeName: z.string().exactOptional(),
  })
  .meta({ ref: 'DeliverySlaPerType2' })

export type DeliverySlaPerType2 = z.infer<typeof DeliverySlaPerType2Schema>

export const Region2Schema = z
  .object({
    CountryCode: z.string().exactOptional(),
    CultureInfoName: z.string().exactOptional(),
    Id: z.int32().exactOptional(),
    IsPersisted: z.boolean().exactOptional(),
    IsRemoved: z.boolean().exactOptional(),
    Name: z.string().exactOptional(),
    ZipCode: z.string().exactOptional(),
  })
  .nullable()
  .meta({ ref: 'Region2' })

export type Region2 = z.infer<typeof Region2Schema>

export const DeliverySlaSampleSchema = z
  .object({
    DeliverySlaPerTypes: z.array(DeliverySlaPerType2Schema).meta({ description: '' }),
    Region: Region2Schema,
  })
  .meta({ examples: [{ DeliverySlaPerTypes: [], Region: null }] })
  .meta({ ref: 'DeliverySlaSample' })

export type DeliverySlaSample = z.infer<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = z
  .object({ EstimatedTimeSpanToDelivery: z.string(), Price: z.number(), TypeName: z.string() })
  .meta({
    examples: [{ EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' }],
  })
  .meta({ ref: 'DeliverySlaPerType' })

export type DeliverySlaPerType = z.infer<typeof DeliverySlaPerTypeSchema>

export const RegionSchema = z
  .object({
    CountryCode: z.string(),
    CultureInfoName: z.string(),
    Id: z.int32(),
    IsPersisted: z.boolean(),
    IsRemoved: z.boolean(),
    Name: z.string(),
    ZipCode: z.string(),
  })
  .nullable()
  .meta({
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
  })
  .meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const GeneratedObjectSchema = z
  .object({
    DeliverySlaPerTypes: z.array(DeliverySlaPerTypeSchema).meta({ description: '' }),
    Region: RegionSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'generatedObject' })

export type GeneratedObject = z.infer<typeof GeneratedObjectSchema>

export const InstallmentSchema = z
  .object({
    InterestRate: z.number(),
    Name: z.string(),
    NumberOfInstallments: z.int32(),
    PaymentSystemGroupName: z.string(),
    PaymentSystemName: z.string(),
    TotalValuePlusInterestRate: z.number(),
    Value: z.number(),
  })
  .meta({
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
  })
  .meta({ ref: 'Installment' })

export type Installment = z.infer<typeof InstallmentSchema>

export const CommertialOfferSchema = z
  .object({
    AvailableQuantity: z.int32(),
    BuyTogether: z.array(z.string()).meta({ description: '' }),
    CacheVersionUsedToCallCheckout: z.string(),
    DeliverySlaSamples: z.array(DeliverySlaSampleSchema).meta({ description: '' }),
    DeliverySlaSamplesPerRegion: z.record(z.string(), GeneratedObjectSchema),
    DiscountHighLight: z.array(z.string()).meta({ description: '' }),
    GetInfoErrorMessage: z.string().nullable(),
    GiftSkuIds: z.array(z.string()).meta({ description: '' }),
    Installments: z.array(InstallmentSchema).meta({ description: '' }),
    ListPrice: z.number(),
    Price: z.number(),
    PriceValidUntil: z.string(),
    Tax: z.number(),
    Teasers: z.array(z.string()).meta({ description: '' }),
  })
  .meta({ ref: 'CommertialOffer' })

export type CommertialOffer = z.infer<typeof CommertialOfferSchema>

export const DepartmentSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({ examples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }] })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const ImageSchema = z
  .object({
    imageId: z.string(),
    imageLabel: z.string(),
    imageTag: z.string(),
    imageText: z.string().nullable(),
    imageUrl: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const ReferenceIdSchema = z
  .object({ Key: z.string(), Value: z.string() })
  .meta({ examples: [{ Key: 'RefId', Value: '969697' }] })
  .meta({ ref: 'ReferenceId' })

export type ReferenceId = z.infer<typeof ReferenceIdSchema>

export const SellerSchema = z
  .object({
    addToCartLink: z.string(),
    commertialOffer: CommertialOfferSchema,
    sellerDefault: z.boolean(),
    sellerId: z.string(),
    sellerName: z.string(),
  })
  .meta({ ref: 'Seller' })

export type Seller = z.infer<typeof SellerSchema>

export const ItemSchema = z
  .object({
    COR: z.array(z.string()).meta({ description: '' }).exactOptional(),
    TAMANHO: z.array(z.string()).meta({ description: '' }).exactOptional(),
    complementName: z.string(),
    ean: z.string(),
    images: z.array(ImageSchema).meta({ description: '' }),
    itemId: z.string(),
    measurementUnit: z.string(),
    name: z.string(),
    nameComplete: z.string(),
    referenceId: z.array(ReferenceIdSchema).meta({ description: '' }).exactOptional(),
    sellers: z.array(SellerSchema).meta({ description: '' }),
    unitMultiplier: z.number(),
    variations: z.array(z.string()).meta({ description: '' }).exactOptional(),
  })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ExampleSchema = z
  .object({
    brand: z.string(),
    categories: z.array(z.string()).meta({ description: '' }),
    description: z.string().nullable(),
    items: z.array(ItemSchema).meta({ description: '' }),
    link: z.string(),
    linkText: z.string(),
    productId: z.string(),
    productName: z.string(),
    productReference: z.string(),
  })
  .meta({ ref: 'Example' })

export type Example = z.infer<typeof ExampleSchema>

export const ResoluOSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({
    examples: [
      {
        Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
        Name: 'Full-HD',
        Quantity: 10,
      },
    ],
  })
  .meta({ ref: 'ResoluO' })

export type ResoluO = z.infer<typeof ResoluOSchema>

export const TamanhoDaTelaSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({
    examples: [
      {
        Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
        Name: 'Acima de 51 pol.',
        Quantity: 3,
      },
    ],
  })
  .meta({ ref: 'TamanhoDaTela' })

export type TamanhoDaTela = z.infer<typeof TamanhoDaTelaSchema>

export const SpecificationFiltersSchema = z
  .object({
    'Aplicativos de TV': z.array(AplicativosDeTVSchema).meta({ description: '' }),
    Resolução: z.array(ResoluOSchema).meta({ description: '' }),
    'Tamanho da Tela': z.array(TamanhoDaTelaSchema).meta({ description: '' }),
  })
  .meta({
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
  })
  .meta({ ref: 'SpecificationFilters' })

export type SpecificationFilters = z.infer<typeof SpecificationFiltersSchema>

export const Example2Schema = z
  .object({
    Brands: z.array(BrandSchema).meta({ description: '' }),
    CategoriesTrees: z.array(CategoriesTreeSchema).meta({ description: '' }),
    Departments: z.array(DepartmentSchema).meta({ description: '' }),
    SpecificationFilters: SpecificationFiltersSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'Example2' })

export type Example2 = z.infer<typeof Example2Schema>

export const ItemsReturnedSchema = z
  .object({
    criteria: z.string().nullable(),
    href: z.string(),
    name: z.string(),
    thumb: z.string(),
  })
  .meta({
    examples: [
      {
        criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
        href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
        name: 'geladeira em Departamento 8',
        thumb: '',
      },
    ],
  })
  .meta({ ref: 'ItemsReturned' })

export type ItemsReturned = z.infer<typeof ItemsReturnedSchema>

export const Example3Schema = z
  .object({ itemsReturned: z.array(ItemsReturnedSchema).meta({ description: '' }) })
  .meta({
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
  })
  .meta({ ref: 'Example3' })

export type Example3 = z.infer<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
